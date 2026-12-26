#!/usr/bin/env node
/**
 * Watches upstream fabioscarparo/dreame-vacuum-card for new releases / commits,
 * evaluates their usefulness for our FRHOME fork (Dreame L40 Ultra AE, French UI),
 * checks for merge conflicts, and opens a deduplicated GitHub Issue.
 *
 * Usage:
 *   node scripts/upstream-watch.mjs --dry-run
 *   GITHUB_TOKEN=... GITHUB_REPOSITORY=FRHOME/dreame-vacuum-card node scripts/upstream-watch.mjs
 */

import { execFileSync } from "node:child_process";

const UPSTREAM_REPO = process.env.UPSTREAM_REPO || "fabioscarparo/dreame-vacuum-card";
const UPSTREAM_REF = process.env.UPSTREAM_REF || "upstream/main";
const FORK_REPO = process.env.GITHUB_REPOSITORY || "FRHOME/dreame-vacuum-card";
const TOKEN = process.env.GITHUB_TOKEN || "";
const DRY_RUN = process.argv.includes("--dry-run") || process.env.DRY_RUN === "true";
const FORCE_ISSUE = process.env.FORCE_ISSUE === "true";
const LABEL = "upstream-sync";

function git(args, { allowFail = false } = {}) {
  try {
    return execFileSync("git", args, { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }).trim();
  } catch (err) {
    if (allowFail) return { ok: false, stdout: err.stdout || "", stderr: err.stderr || "", code: err.status };
    throw err;
  }
}

async function ghApi(path, { method = "GET", body } = {}) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "frhome-upstream-watch",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new Error(`GitHub API ${method} ${path} failed (${res.status}): ${data?.message || text}`);
  }
  return data;
}

/** Check whether a commit touching src/localize.ts actually edits the French block or shared keys. */
function inspectLocalizeDiff(baseSha, targetSha) {
  const diff = git(["diff", `${baseSha}..${targetSha}`, "--", "src/localize.ts"], { allowFail: true });
  if (typeof diff !== "string" || !diff) return { touchedFr: false, touchedKeys: false, addedLocales: [] };
  const lines = diff.split("\n");
  let currentBlock = "";
  let touchedFr = false;
  let touchedKeys = false;
  const addedLocales = new Set();

  for (const line of lines) {
    const blockMatch = line.match(/^[ +]const ([a-z]{2}): Record<Key, string>/);
    if (blockMatch) {
      currentBlock = blockMatch[1];
      if (line.startsWith("+")) addedLocales.add(currentBlock);
      continue;
    }
    if (line.startsWith("@@")) {
      // Try to infer block from hunk header context if present
      const ctx = line.match(/const ([a-z]{2}): Record<Key, string>/);
      if (ctx) currentBlock = ctx[1];
    }
    if ((line.startsWith("+") || line.startsWith("-")) && !line.startsWith("+++") && !line.startsWith("---")) {
      if (currentBlock === "fr") touchedFr = true;
      if (currentBlock === "en" && /"[a-z0-9_.]+":/.test(line)) touchedKeys = true;
    }
  }

  // Fallback check: inspect line ranges of `const fr:` in target file if hunk started inside fr
  if (!touchedFr && diff.includes("src/localize.ts")) {
    const targetSrc = git(["show", `${targetSha}:src/localize.ts`], { allowFail: true });
    if (typeof targetSrc === "string") {
      const srcLines = targetSrc.split("\n");
      const frStart = srcLines.findIndex((l) => /^const fr: Record<Key, string>/.test(l)) + 1;
      const frEndRel = frStart > 0 ? srcLines.slice(frStart).findIndex((l) => /^};/.test(l)) : -1;
      const frEnd = frEndRel >= 0 ? frStart + frEndRel + 1 : -1;
      if (frStart > 0 && frEnd > frStart) {
        for (const line of lines) {
          const h = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
          if (!h) continue;
          const s = Number(h[1]);
          const e = s + Number(h[2] ?? 1);
          if (e >= frStart && s <= frEnd) touchedFr = true;
        }
      }
    }
  }

  return { touchedFr, touchedKeys, addedLocales: [...addedLocales] };
}

/** Classify each commit for Dreame L40 Ultra AE (Gen5, self-wash + auto-empty, FR UI). */
function classifyCommit(commit, baseSha) {
  const { sha, subject, files } = commit;
  const lower = subject.toLowerCase();
  const srcFiles = files.filter((f) => f.startsWith("src/"));
  const nonNoiseFiles = files.filter((f) => !f.startsWith("dist/") && !["package.json", "package-lock.json", "CHANGELOG.md", "README.md"].includes(f));

  // Pure version bump / docs / screenshots
  if (nonNoiseFiles.length === 0 || /^bump to v?\d/i.test(subject)) {
    return { level: "low", tag: "⚪ Version / Docs", reason: "Bump de version ou documentation uniquement." };
  }

  // Non-L40 hardware only (Aqua10 roller mop / onboard dirty tank / fluffing roller)
  const nonL40Only =
    /(roller|aqua\s*10|fluffing_roller|onboard_dirty_water_tank|water_outlet_filter|track_mop|x50)/i.test(lower) &&
    !/(fix|crash|all|l40|gen5|map|wide|panel|sheet|dialog)/i.test(lower);
  if (nonL40Only) {
    return { level: "low", tag: "⚪ Autre modèle", reason: "Semble spécifique à un autre modèle (ex. Aqua10 / rouleau), non applicable au L40 Ultra AE." };
  }

  // Pure localization commit
  if (srcFiles.length === 1 && srcFiles[0] === "src/localize.ts") {
    const loc = inspectLocalizeDiff(`${sha}~1`, sha);
    if (loc.touchedFr || loc.touchedKeys) {
      return {
        level: "medium",
        tag: "🟡 Traduction FR / UX",
        reason: `Modifie des textes français${loc.addedLocales.length ? ` (+ langue(s): ${loc.addedLocales.join(", ")})` : ""}.`,
      };
    }
    return {
      level: "low",
      tag: "⚪ Autre langue",
      reason: `Ajout/correction d'une autre langue (${loc.addedLocales.join(", ") || "non-FR"}), sans impact en français.`,
    };
  }

  // Core bug fixes, vector map, layout, discovery, actions, sheets
  const touchesCore = srcFiles.some((f) =>
    /^src\/(card|map|map-data|vector-map|discover|actions|sheets|popover|styles)\.ts$/.test(f)
  );
  const isFix = /\b(fix|fixes|bug|crash|freeze|broken|scroll|touch|zoom|tap|drag|leak|race|unavailable)\b/i.test(lower);
  const isLayoutOrMap = /\b(map|svg|zone|room|spot|goto|carpet|obstacle|wide|panel|tablet|mobile|phone|kiosk|sheet|dialog|floor|dock|station|cleangenius|wetness|shortcut|history)\b/i.test(lower);

  if (touchesCore && (isFix || isLayoutOrMap)) {
    return {
      level: "high",
      tag: isFix ? "🔴 Correctif important" : "🔴 Fonctionnalité cœur",
      reason: `Touche le cœur de la carte (${srcFiles.join(", ")}). Utile pour le L40 Ultra AE / multi-écrans.`,
    };
  }

  if (srcFiles.length > 0) {
    return {
      level: "medium",
      tag: "🟡 Amélioration",
      reason: `Modifie ${srcFiles.join(", ")}. À vérifier selon l'intérêt pour ton usage.`,
    };
  }

  return { level: "low", tag: "⚪ Maintenance", reason: `Modifie uniquement ${files.join(", ")}.` };
}

/** Non-destructive dry-run merge conflict check using git merge-tree. */
function checkMergeConflicts(targetRef) {
  const res = git(["merge-tree", "--write-tree", "--name-only", "HEAD", targetRef], { allowFail: true });
  if (typeof res === "string") {
    return { clean: true, srcConflicts: [], otherConflicts: [] };
  }
  const lines = String(res.stdout || "").split("\n").map((l) => l.trim()).filter(Boolean);
  // First line is tree OID, subsequent lines until blank/CONFLICT are conflicting paths
  const paths = new Set();
  for (const l of lines.slice(1)) {
    if (l.startsWith("CONFLICT")) {
      const m = l.match(/in\s+(.+)$/);
      if (m) paths.add(m[1].trim());
    } else if (!l.startsWith("Auto-merging") && !l.startsWith("Changed") && l.includes("/")) {
      paths.add(l);
    } else if (/^[a-zA-Z0-9._-]+\.(json|md|ts|js|yml|yaml)$/.test(l)) {
      paths.add(l);
    }
  }
  const all = [...paths].sort();
  return {
    clean: all.length === 0,
    srcConflicts: all.filter((f) => f.startsWith("src/")),
    otherConflicts: all.filter((f) => !f.startsWith("src/")),
  };
}

async function ensureLabel() {
  try {
    await ghApi(`/repos/${FORK_REPO}/labels/${encodeURIComponent(LABEL)}`);
  } catch {
    await ghApi(`/repos/${FORK_REPO}/labels`, {
      method: "POST",
      body: {
        name: LABEL,
        color: "0a76b8",
        description: "Suivi automatique des mises à jour upstream fabioscarparo/dreame-vacuum-card",
      },
    });
  }
}

async function issueExistsForMarker(marker) {
  const issues = await ghApi(`/repos/${FORK_REPO}/issues?labels=${encodeURIComponent(LABEL)}&state=all&per_page=100`);
  return issues.find((i) => typeof i.body === "string" && i.body.includes(marker)) || null;
}

async function main() {
  const mergeBase = git(["merge-base", "HEAD", UPSTREAM_REF]);
  const upstreamSha = git(["rev-parse", UPSTREAM_REF]);
  const upstreamShort = upstreamSha.slice(0, 7);

  // List commits on upstream/main not in HEAD
  const rawLog = git(["log", "--reverse", "--format=%H%x1f%s%x1f%ad", "--date=short", `HEAD..${UPSTREAM_REF}`]);
  if (!rawLog) {
    console.log("Fork is already up to date with upstream/main.");
    return;
  }

  const commits = rawLog.split("\n").map((line) => {
    const [sha, subject, date] = line.split("\x1f");
    const filesRaw = git(["diff-tree", "--no-commit-id", "--name-only", "-r", sha]);
    const files = filesRaw ? filesRaw.split("\n").filter(Boolean) : [];
    const entry = { sha, short: sha.slice(0, 7), subject, date, files };
    entry.eval = classifyCommit(entry, mergeBase);
    return entry;
  });

  // Fetch latest upstream release from GitHub API
  let latestRelease = null;
  try {
    latestRelease = await ghApi(`/repos/${UPSTREAM_REPO}/releases/latest`);
  } catch (err) {
    console.warn(`Could not fetch latest upstream release: ${err.message}`);
  }

  const releaseTag = latestRelease?.tag_name || null;
  const markerId = releaseTag ? `${releaseTag}@${upstreamShort}` : `main@${upstreamShort}`;
  const marker = `<!-- upstream-ref: ${markerId} -->`;

  const hasHigh = commits.some((c) => c.eval.level === "high");
  const hasMedium = commits.some((c) => c.eval.level === "medium");
  const verdict = hasHigh
    ? "🟢 **Recommandé d'intégrer** — contient des correctifs ou fonctionnalités utiles pour le Dreame L40 Ultra AE / multi-écrans."
    : hasMedium
      ? "🟡 **Optionnel (gain mineur)** — amélioration cosmétique ou traduction française mineure ; peut attendre la prochaine release plus conséquente."
      : "⚪ **Probablement inutile pour ton usage** — uniquement langues non-FR, documentation ou matériel différent ; tu peux fermer cette issue sans rien faire.";

  const conflicts = checkMergeConflicts(UPSTREAM_REF);
  const diffStat = git(["diff", "--stat", `${mergeBase}..${UPSTREAM_REF}`, "--", "src/"]);

  // Detect tag name collision with our fork's existing tags
  let tagCollisionNote = "";
  if (releaseTag) {
    const forkTags = git(["tag", "-l", releaseTag]);
    if (forkTags === releaseTag) {
      tagCollisionNote = `\n> ⚠️ **Attention collision de tag** : le tag \`${releaseTag}\` existe déjà sur notre fork \`${FORK_REPO}\`. Lors de la prochaine release de notre fork, utiliser un suffixe comme \`${releaseTag}-frhome.1\`.\n`;
    }
  }

  const title = releaseTag
    ? `[Upstream] ${releaseTag} disponible (${hasHigh ? "recommandé" : hasMedium ? "optionnel" : "a priori inutile"})`
    : `[Upstream] ${commits.length} nouveau(x) commit(s) sur main (${upstreamShort})`;

  const commitRows = commits
    .map((c) => `| [\`${c.short}\`](https://github.com/${UPSTREAM_REPO}/commit/${c.sha}) | ${c.eval.tag} | ${c.subject.replace(/\|/g, "\\|")} | ${c.eval.reason.replace(/\|/g, "\\|")} |`)
    .join("\n");

  const conflictSection = conflicts.clean
    ? "✅ **Aucun conflit détecté** lors de la simulation de fusion (`git merge-tree`)."
    : [
        "⚠️ **Conflits potentiels détectés lors d'un merge complet** :",
        conflicts.srcConflicts.length
          ? `- Fichiers source (\`src/\`) : ${conflicts.srcConflicts.map((f) => `\`${f}\``).join(", ")}`
          : "- Aucun conflit dans `src/` 🎉",
        conflicts.otherConflicts.length
          ? `- Autres fichiers (souvent \`dist/\` à rebuilder via \`npm run build\`, \`package.json\`, \`CHANGELOG.md\`) : ${conflicts.otherConflicts.map((f) => `\`${f}\``).join(", ")}`
          : "",
      ].filter(Boolean).join("\n");

  const body = [
    marker,
    `## 🔍 Veille upstream : \`${UPSTREAM_REPO}\``,
    "",
    `**Verdict pour ton Dreame L40 Ultra AE (FR)** : ${verdict}`,
    tagCollisionNote,
    releaseTag
      ? `- **Dernière release upstream** : [${releaseTag}](${latestRelease.html_url}) (publiée le ${String(latestRelease.published_at || "").slice(0, 10)})`
      : `- **Branche upstream** : \`main\` (\`${upstreamShort}\`)`,
    `- **Base commune avec notre fork** : \`${mergeBase.slice(0, 7)}\` → **${commits.length} commit(s)** d'écart`,
    "",
    ...(latestRelease?.body
      ? ["### 📝 Notes de release upstream", "", latestRelease.body.trim(), ""]
      : []),
    "### 📊 Analyse commit par commit (pertinence L40 Ultra AE & FR)",
    "",
    "| Commit | Priorité | Message | Analyse |",
    "| :--- | :--- | :--- | :--- |",
    commitRows,
    "",
    ...(diffStat
      ? ["### 📁 Fichiers `src/` modifiés en amont", "", "```", diffStat, "```", ""]
      : []),
    "### 🔀 Simulation de fusion avec notre fork",
    "",
    conflictSection,
    "",
    "### 🛠️ Si tu décides d'intégrer ces changements",
    "",
    "```bash",
    `git remote add upstream https://github.com/${UPSTREAM_REPO}.git 2>/dev/null || true`,
    "git fetch upstream --no-tags",
    "# Option A (recommandée si 1 seul commit utile) : cherry-pick ciblé",
    ...commits.filter((c) => c.eval.level !== "low").map((c) => `git cherry-pick ${c.sha}  # ${c.subject}`),
    "# Option B : fusion complète",
    "git merge --no-commit upstream/main",
    "# Puis vérifier et reconstruire le bundle :",
    "npm ci && npm run check",
    "```",
    "",
    "_Si cette mise à jour n'est pas utile pour ton Dreame L40 Ultra AE, ferme simplement cette issue : l'automatisation ne la recréera pas pour cette version._",
  ].join("\n");

  if (DRY_RUN) {
    console.log("=== TITLE ===");
    console.log(title);
    console.log("\n=== BODY ===\n");
    console.log(body);
    return;
  }

  if (!TOKEN) {
    throw new Error("GITHUB_TOKEN is required when not running with --dry-run");
  }

  await ensureLabel();
  if (!FORCE_ISSUE) {
    const existing = await issueExistsForMarker(marker);
    if (existing) {
      console.log(`Issue already exists for ${markerId}: #${existing.number} (${existing.html_url})`);
      return;
    }
  }

  const created = await ghApi(`/repos/${FORK_REPO}/issues`, {
    method: "POST",
    body: { title, body, labels: [LABEL] },
  });
  console.log(`Created issue #${created.number}: ${created.html_url}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
