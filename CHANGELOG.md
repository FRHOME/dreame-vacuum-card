# Changelog

Every release of Dreame Card, newest first. Each one is also published as a [GitHub release](https://github.com/fabioscarparo/dreame-vacuum-card/releases) with the bundle attached.

## [0.1.17-frhome.2] - 2026-12-29

### Audit Fixes (UI & Core)
- **Accurate header status during pause, return & mop washing**: stops `modeLine` from masking `Paused`, `Returning to dock`, or `Washing mops` in the header subtitle; shows `CleanGenius · Routine · Aspirer & laver` when actively cleaning and `<state> · CleanGenius` when paused/washing/returning.
- **Full-width wetness slider on phones**: makes `.quick-item:has(.slider)` span both columns below `560 px` so the 1–32 wetness slider gets ~240 px of draggable width instead of a cramped 54 px.
- **Mode-scoped selection state**: prevents a zone or point drawn in another mode from leaking `×1` / Stains / Clear pills when switching back to `Rooms` mode.
- **Overflow protection on live telemetry bar**: keeps progress/area/time metrics unclipped on narrow phones even for long room names (e.g. `Chambre à coucher principale`), and refreshes chip strip scroll fades on resize/orientation change.
- **Visual editor & Tile feature fixes**: auto-fills `device_id` from `entity` when opening the visual editor on entity-configured cards, and fixes the broken `.action.pressed` highlight in `DreameStationFeature`.

## [0.1.17-frhome.1] - 2026-12-29

### Responsive UX Overhaul (Phone, Tablet & Desktop)
- **Zero-overlap 3-band map card**: moves the floor selector, Planning pill, live Skip-room pill, room strip, and contextual selection tools (`×1`, Stains, Clear) completely outside the map canvas into clean top and bottom bands so nothing ever covers the floor plan on phones, tablets, or desktops.
- **Progressive disclosure for selection tools**: hides passes, stain-cleaning, and clear pills until at least one room, zone, or spot is actually selected, keeping the resting and monitoring views clean and readable.
- **Single-line live telemetry bar with real progress bar**: replaces the multi-row wrapping status pills and duplicated header text with a crisp header subtitle (`CleanGenius · Routine · Aspirer & laver`) plus one unified horizontal bar (`71% · 18 m² · 26 min` | `● Cuisine`) with an edge-to-edge progress bar underneath.
- **Primary actions above the fold on mobile**: moves the action bar directly beneath the mode selector (above quick settings), renders readable icon+label mode tabs on narrow phones (`Maison`, `Pièces`, `Zone`, `Point`, `Aller`), displays a dedicated full-width labeled green `Apply (N rooms)` + Cancel bar when editing mid-run, and moves secondary utilities (`Locate`, `Remote`) into the Station sheet on compact screens while keeping them on wide screens.
- **Compact 1-row live settings summary**: collapses locked CleanGenius/running job settings from 5 stacked tiles into one sleek tappable summary bar (`CleanGenius · Routine` / `Aspirer & laver · Classique · Humide 16 · Classique 🔒 ›`), cutting vertical scroll height in half on phones.

## [0.1.16-frhome.1] - 2026-12-29

### Features & Live Cleaning UX
- **Live active mode & CleanGenius visibility**: displays an active CleanGenius / cleaning mode badge in the status strip AND keeps the bottom settings bar visible with locked read-only job tiles (CleanGenius, mode, suction, wetness 1-32, route) read directly from `vacuum.attributes` whenever the robot firmware locks selects during a run.
- **Live room queue, skip current room, and add/exclude rooms or zones mid-run**: highlights queued vs excluded vs completed rooms directly on the map and bottom chip strip; tapping any room during a run pre-seeds the remaining queue to add or exclude rooms, drawing a zone or picking a spot surfaces a live green Apply / Clean button next to Pause, and a 1-tap `Skip <room>` pill skips the active room.
- **Zero overlap on wide screens and top of map**: moves the status strip to its own full-width row below the header (so robot name, status, and all 6 menu buttons never truncate or collide) and adds `insetTop` (`48 px`) to `<frhome-dreame-card-map>` so top-left floating pills never cover room labels (plus hides pre-launch-only pills while running).

## [0.1.15-frhome.2] - 2026-12-27

### Fixes & Code Quality Audit
- **Opaque `--map-bg` for translucent glass themes**: prevents `.halo-stroke` wall outlines from bleeding through doorways on translucent themes (such as `Active3 Glass`) while matching the map canvas identically in dark and light mode.
- **Preserved room colors on active chips**: stops `.chip[aria-pressed="true"]` from overriding per-room `--chip-color`, and uses valid `aria-selected` styling on sheet tabs.
- **Live minute refresh for next-run schedule pill**: adds a lifecycle-cleaned 60 s timer while active schedules exist so the next-run pill stays accurate across the day and past midnight on wall tablets.
- **Full state hygiene & memoization**: resets all scheduler state on robot switch, reloads schedules when `schedule_entity` changes in config, memoizes `rooms` to prevent redundant map re-renders, and removes hardcoded French entity IDs in favor of auto-discovery.
- **Unified scheduler & control polish**: shares one `wetnessBandKey` (1-10 Dry, 11-22 Moist, 23-32 Wet) between card controls and scheduler, unifies delete confirmation on `host.confirm()` with Cancel + Confirm buttons, filters hidden rooms in the schedule room picker, adds inline validation hints when Save is disabled, formats weekdays on native Dreame schedules without duplicating them in Settings, and aligns Tile card features (`src/features.ts`) with the Maison design system.

## [0.1.15-frhome.1] - 2026-12-27

### UI Redesign ("Maison" / Apple Home / iOS)
- **Complete visual overhaul aligned with the Maison / Apple Home dashboard**: SF Pro typography, Apple system color palette (`#0A84FF` accent, `#30D158` toggles/success, `#FF9F0A` warnings, `#FF453A` alerts), borderless layered surfaces (`var(--maison-fill)`, `var(--maison-surface-2)`), `22px` card radius, `28px` blurred-backdrop modal sheets, and subtle tactile press feedback (`scale(0.97)`).
- **Frosted glass map overlays**: floor selector, next-run Planning pill, room chips strip, room labels, and grouped zoom controls now use frosted glass capsules (`backdrop-filter: blur(18px) saturate(1.7)`) with hairline borders over a deep clean map canvas.
- **iOS inset grouped settings & true iOS switches**: all sheet lists (*Cleaning*, *Rooms*, *Planning*, *Station*, *Maintenance*, *Settings*, *History*) render as borderless inset grouped cards with `46x28` Apple Green switches, rounded segmented controls, and frosted-glass option menus.
- **Header space fix on wide screens**: expands the robot header cleanly across unused status columns when idle so the robot name and status text no longer truncate unnecessarily.

## [0.1.14-frhome.2] - 2026-12-27

### Fixes
- **Scheduler render crash (`host.t` unbound `this`)**: fixed unbound prototype method callbacks passed to `targetDescription`, `presetDescription`, and `wetnessLabel` that threw `TypeError` during Lit rendering when opening Custom mode or viewing saved schedules.
- **Scheduler toggles, rows, slider, and mobile segmented controls**: replaced unstyled `.switch` / `.list` / `.row-text` / `.slider-control` markup with the card's real `.toggle` + `.toggle-thumb`, `.group-rows`, `.sched-row-*`, `.slider`, and dedicated `.sched-seg` styles so every toggle, slider, and segmented option renders crisply and responds to every tap on mobile, tablet, and desktop.
- **Explicit `target` on `todo.*` service calls**: passes `{ entity_id }` in the `target` parameter for `todo.add_item`, `todo.update_item`, and `todo.remove_item`, and listens to both `input` and `change` events on the time picker with dark/light `color-scheme`.

## [0.1.14-frhome.1] - 2026-12-27

### Features
- **Built-in non-admin Scheduler (`Planning`)**: full visual cleaning scheduler backed by Home Assistant Core `local_todo` (auto-discovers `todo.dreame_planning`) so non-admin family/tablet users can create, edit, enable/disable, test, and delete schedules directly from the card with zero custom-component dependencies.
- **Next-run pill on the map**: compact pill next to the floor selector displays the next upcoming scheduled run (e.g. `Lun 09:30`) and opens the Scheduler sheet in one tap.
- **4-block guided schedule editor**: configure time + weekdays/presets, target (whole home, rooms per floor with smart icons, or shortcut + passes), cleaning settings (current, CleanGenius, or custom mode/suction/wetness 1-32), and safety/alarm conditions.
- **Alarmo motion-sensor bypass integration**: per-schedule and global toggle to temporarily bypass interior motion sensors when the alarm is armed while keeping perimeter doors armed, with automatic re-arming once docked.
- **Dreame native schedules preview**: read-only preview of any schedules configured in the Dreamehome app to prevent surprises or duplicates.

## [0.1.13-frhome.3] - 2026-12-27

### Improvements
- **Exact wall-to-room alignment (3-layer architectural halo)**: renders the outer architectural wall directly from the exact room polygons via a halo + background mask stack, eliminating any drift between room fills and outer wall lines while keeping doorways clean and open.
- **Crisper, more faithful vector geometry**: dials back smoothing (`epsilon: 1.35`, single-pass denoise, tighter orthogonal snap, crisp architectural corners without Bezier corner melting) so real room corners and recesses stay true to the apartment while still removing LIDAR staircases and chair-leg holes.
- **Smart room icons**: replaces generic/awkward Dreame defaults (`mdi:home-outline`, `mdi:foot-print`, and `mdi:toilet` on bathrooms) with accurate MDI icons inferred from multilingual room names (`Toilettes`, `Dressing`, `Couloir`, `Chambre ...`, `Salle de bain`, `Mezzanine`, etc.).

## [0.1.13-frhome.2] - 2026-12-27

### Improvements
- **Architectural vector map rendering (v2)**: replaces the raw speckled 1-pixel LIDAR wall bitmap (`wallRuns`) in simplified mode with a single clean, continuous architectural wall stroke traced from the unified floor+rooms silhouette; filters out small interior holes (chair/table legs < 55 grid cells) while keeping real architectural islands/pillars; strengthens Douglas-Peucker simplification (`epsilon: 2.2`), adds orthogonal wall snapping for razor-straight walls, and softens corners with subtle quadratic Bezier rounding.

## [0.1.13-frhome.1] - 2026-12-27

### Features
- **Simplified vector map rendering (`simplify_map`)**: denoises single-cell LIDAR noise, traces exact outer and inner boundary contours, and applies Ramer-Douglas-Peucker polygon simplification with crisp architectural borders (`geometricPrecision`), replacing the raw 5 cm staircase grid while keeping pixel-exact hit testing. Enabled by default and toggleable in the visual editor under Map options.
- **Live active room highlight**: highlights the room currently being cleaned (`current_segment`) with a gentle pulsing accent overlay and a live dot on its room label, keeping the room name visible even on smaller rooms.
- **Saved floors visual gallery**: browse saved floor maps (`camera.*_map_1..4`) as thumbnails in Settings > Map and switch the active floor in one tap, with an active badge on the selected floor.
- **Two-tap confirmation for disruptive actions**: protects `base_station_self_repair`, `empty_water_tank`, `water_tank_draining`, `start_fast_mapping`, and `start_mapping` with a timed inline confirmation step to prevent accidental taps.
- **Wetness level bands**: displays a localized qualitative band (`Dry` / `Moist` / `Wet` · `Sec` / `Humide` / `Mouillé`) next to the numeric 1-32 wetness slider value.
- **Reload shortcuts button**: adds a quick refresh icon next to saved shortcuts in the Cleaning sheet (`button.reload_shortcuts`).

### Fixes
- **Deduplicated wetness controls**: hides the redundant 3-level `select.mop_pad_humidity` control whenever the fine-grained `number.wetness_level` (1-32) slider is available (quick settings, Cleaning sheet, and Rooms sheet).
- **Accurate washing and drying header states**: detects active mop washing, paused washing, and drying reliably from `vacuum_state` on Gen5/L40 robots.
- **More readable small-room labels**: lowers the room label visibility threshold (`> 46 px` instead of `> 70 px`, and always visible for the active room).
- **Phone-friendly zone hint**: ports upstream `v0.1.13` shortened `hint.zone_edit` copy across `it`, `de`, `fr`, and `es`.

## [0.1.13] - 2026-12-26

### Features
- **FRHOME fork identity**: registered as **FRHOME Dreame Card** (`custom:frhome-dreame-card`) with `frhome-dreame-card-*` tile features so it can run side-by-side with the upstream card without element collisions.
- **Dreame L40 Ultra AE & Gen5 entity support**: grouped `switch.auto_add_detergent` (Station > Mop washing), `switch.gap_cleaning_extension` and `switch.mopping_under_furnitures` (Cleaning > Mopping), `button.start_recleaning` (Cleaning > Route), `sensor.relocation_status` and `sensor.mapping_time` (Settings > Map), `sensor.task_type` and `sensor.stream_status` (Settings > System), and robot firmware version in Settings > About.
- **Smooth sliders for medium-range numbers**: `wetness_level` (1-32), `self_clean_area`, and `self_clean_time` now render as interactive sliders with live value preview instead of one-by-one steppers.
- **Ignore/unignore obstacles from the card**: toggle obstacle ignore status directly from the map obstacle popover and the History obstacle gallery via `dreame_vacuum.vacuum_set_obstacle_ignore`.
- **Gen5 map overlays**: render `passable_thresholds`, `impassable_thresholds`, `ramps`, and `curtains` on vector maps.
- **Quick room reordering**: move rooms earlier or later directly in the Rooms sheet via `dreame_vacuum.vacuum_set_cleaning_sequence` with optimistic UI updates.
- **Map backups & temporary map management**: preview and restore saved recovery map snapshots (`vacuum_restore_map`) and save/discard active temporary maps in Settings > Map.
- **Shortcuts strip & stain cleaning toggle**: launch saved robot shortcuts in one tap from the main card (hideable via `hide: [shortcuts]`), and toggle `water_stain_cleaning` on room, zone, and spot runs.
- **Patrol history**: display `sensor.cruising_history` runs in the History sheet.
- **Tile card setting feature**: added `cleangenius_mode`, `wetness_level` (slider row), `mop_extend_frequency`, `auto_recleaning`, and `auto_rewashing`.

### Fixes
- **Station drainage status chip**: surface active `sensor.station_drainage_status` in the status chips without duplicating `sensor.drainage_status`.
- **Mop pad terminology**: use neutral mop-pad labels across all five languages instead of roller-specific wording.

## [0.1.12] - 2026-12-24

### Features
- **Wide layout**: on landscape tablets and wide dashboards (900 px and above), the entire card fits on one screen. Header, status, and menu share the top row, the map spans the full width, modes sit alongside the action buttons, and quick settings line up in one row instead of pushing the start button below the fold. Phones and standard columns keep the vertical layout.
- **Full-screen panel view**: when used as the only card in a panel view on wide screens, the card fills the available height and gives the map the remaining space, even when kiosk mode hides Home Assistant's header.

### Fixes
- **Map after resize**: when the card changed size, such as rotating a tablet, the map could remain clipped at the top. It now refits automatically unless you are zoomed in.
- **Double tap on the map**: double-tapping zoomed in, but also registered as two room taps. In "Whole home" mode this left the card in "Rooms" with nothing selected and Start disabled. Double-tapping now only zooms, leaving the mode, room selection, and point untouched.
- **Page scroll behind a sheet**: scrolling with the wheel over a sheet's header or backdrop could scroll the dashboard behind it. The page now stays locked like Home Assistant's own dialogs, and any open sheet closes when the card leaves the page.
- **Detected carpets**: the map previously showed only manually added carpets. It now also displays carpets detected by the robot, excluding those marked as ignored.

## [0.1.11] - 2026-12-22

### Features
- **Water volume**: robots without a self-wash base, such as the D9 Max, now have their water volume in the quick settings, the Cleaning sheet, the room settings and the setting tile feature. Thanks to @grkpi (#2).

## [0.1.10] - 2026-12-22

### Fixes
- **Remote control stop**: letting go of an arrow while the last move was still being sent could drop the stop command, a regression of 0.1.9. The stop now always follows the last move.
- **Zone being moved**: putting a second finger on the map while moving or resizing a zone left it drawn in the new place while the robot got the old one. The zone now goes back to where it was.
- **Untranslated states**: when Home Assistant loaded its translations after the card, states could stay as raw values, such as `charging_completed`, until the robot changed. The card and the tile features now redraw as soon as the translations arrive.
- **Maps in the cleaning history**: two cleanings started in the same minute, or a skipped row, shifted the maps of the ones after them. Each cleaning now shows its own map.
- **Switching robot in the editor**: the map of the previous robot stayed on the card when the new one could not be downloaded.
- **Obstacle panel**: opening a sheet with the panel of an obstacle open made the panel appear again when the sheet was closed.

### Performance
- The map is no longer downloaded twice when Home Assistant updates the card during the download.
- A card hidden by a visibility condition no longer downloads the map.

## [0.1.9] - 2026-12-21

### Fixes
- **Duplicate entity resolution**: when a robot had both a live entity and an orphaned `restored` copy for the same key, the restored one could win over the live entity. Live entities now always take priority.
- **Remote control ordering**: move steps are now serialised one at a time, so a slow response cannot arrive after the stop command when you let go.
- **Switching robot in the editor**: changing `device_id` or `entity` now clears selections, timers, cached images and open panels from the previous robot.
- **Popover repositioning**: tapping a second obstacle or option pill while a popover is already open now moves the panel to the new anchor instead of keeping the old position.
- **Cleaning history and inputs**: invalid or empty cleaning history rows are skipped, numeric controls clamp out-of-range attributes safely, and clearing a time field restores the previous value instead of sending an empty time.
- **Touch hover states and disconnect cleanup**: hover highlights apply only on pointer devices with hover support, and disconnecting the card cancels pending timers, map fetches and active map gestures cleanly.

## [0.1.8] - 2026-12-17

### Fixes
- **Settings from dreame-vacuum 2.0.4**: the new obstacle crossing, stain recognition, voice and power saving settings showed up under *Other*. They now sit in the *Obstacles and AI*, *Voice and lights* and *Charging* groups, next to the settings they replace on newer robots.

### Documentation
- The bug report form says that *Current map data* is a camera entity, not a switch, to enable in Home Assistant's entity settings.

## [0.1.7] - 2026-12-11

### Fixes
- **Integration version in the debug info**: the version of the dreame-vacuum integration could be read from the update entity of this card, or of another repository with "dreame vacuum" in its name. It now comes only from the integration's own update entity.

### Documentation
- Dreame Vacuum Card is in the default HACS catalog, which is the Marketplace since Home Assistant 2026.11. The installation steps no longer ask to add a custom repository, and the bug report form points to the Marketplace.

## [0.1.6] - 2026-12-09

### Fixes
- **Maintenance notice names**: parts due for care showed the integration's internal keys, such as `sensor` or `water_outlet_filter`, and on the card each one appeared twice. They now use the same names as the maintenance tiles, each part once with its remaining life.
- **Maintenance sheet spacing**: the notice at the top of the sheet no longer touches the tabs, and it lists only the parts that have no tile.

### Documentation
- Add a preview of the floor switcher to the README.

## [0.1.5] - 2026-12-08

### Features
- **Floor switcher**: on robots with multi-floor maps, a chip over the map shows the current floor and lists the others, so the floor no longer has to be changed from the Settings sheet. It is locked during a run.
- **Floor on the tile**: the *Dreame Card setting* tile feature can show `selected_map`, to change floor from a Tile card.

### Fixes
- **Selections across floors**: picked rooms, zones and points are cleared when the robot changes floor, from the card or by itself. Room numbers repeat on every floor, so a pick made on one floor could clean rooms of another.

### Documentation
- Describe the floor switcher and the new tile setting in the README.

## [0.1.4] - 2026-12-04

### Features
- **Choose the station buttons on the tile**: the *Dreame Card station* tile feature now has a visual editor. It lists the station buttons your robot has, such as base station cleaning and self-repair, and shows the ones you check. With none checked it shows the first four, as before.

### Documentation
- List the valid `actions` keys of the station feature in the README.
- Add this changelog.

## [0.1.3] - 2026-12-02

### Features
- **German, French and Spanish**: the card's own strings (modes, actions, sheets, maintenance, editor) are now translated, using the same terms as the `dreame-vacuum` integration's translations. Regional variants such as `de-CH` or `fr-CA` use their base language; other languages still fall back to English. Corrections from native speakers are welcome.

### Fixes
- **Part names in German**: the reset confirmation keeps nouns capitalized, and the reset button's screen-reader label is a complete translated phrase instead of a word order built in code.

### Maintenance
- Map loader tests wait for finished downloads instead of a fixed time, so they no longer fail on busy CI runners.

### Documentation
- Add previews of the remaining sheets and card states to the README, and list the new languages.

## [0.1.2] - 2026-12-02

### Fixes
- **Avoid collision with Tasshack/dreame-vacuum v2.0+ embedded card**: rename custom elements from `dreame-vacuum-card` to `dreame-card` (Card Picker name: **Dreame Card**), along with `dreame-card-editor`, `dreame-card-map`, and the tile features (`custom:dreame-card-rooms-feature`, `custom:dreame-card-setting-feature`, `custom:dreame-card-station-feature`).

### Migration
- Update existing YAML cards from `type: custom:dreame-vacuum-card` to `type: custom:dreame-card` (and tile features from `custom:dreame-vacuum-*-feature` to `custom:dreame-card-*-feature`).
- The repository name and bundle filename (`dreame-vacuum-card.js`) are unchanged, so HACS updates in place.

## [0.1.1] - 2026-12-02

### Fixes
- **Cleaning path freezing mid-run**: filter empty and single-point `path` segments emitted by `dreame-vacuum` (e.g. across room, carpet, or mop-wash transitions) so invalid SVG `ML` commands no longer abort rendering of subsequent path segments, and deduplicate repeated consecutive vertices.
- **Map loader stalls**: add a 15 s request timeout (`AbortController`), `cache: "no-store"`, error retry backoff without locking on failed URLs, and proper resume when reconnecting the card or returning to the tab.
- **Live path reliability**: track `camera.*_map` `frame_id` alongside `entity_picture` for same-second updates, and keep the active cleaning path on same-floor frames where `dreame-vacuum` omits `path` entities while path length is unchanged.

### Documentation
- Add card icon, light/dark header wordmark, and status badges to the README.

## [0.1.0] - 2026-12-02

First release of **Dreame Vacuum Card**, a native-style Home Assistant dashboard card for Dreame robot vacuums using the [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum) integration.

### Highlights
- **Interactive vector map**: client-side SVG rendering from `camera.<name>_map_data` with rooms, labels, walls, no-go/no-mop zones, virtual walls, live path, furniture, carpets, clickable obstacle photos, pan/zoom up to 8×, and live cleaning order strip. Automatic fallback to `camera.<name>_map` with calibration points.
- **Cleaning modes & quick settings**: whole home, ordered room selection, up to 5 movable/resizable zones, spot, and go-to (1 to 3 passes), plus context-aware quick settings and hold-to-drive remote control.
- **Control sheets**: Cleaning (with shortcuts), Rooms (with per-room overrides), Station, Maintenance (consumables with resets), Settings (with automatic Other/Diagnostics fallback and redacted debug export), and History.
- **Tile card features**: `dreame-vacuum-rooms-feature`, `dreame-vacuum-setting-feature`, and `dreame-vacuum-station-feature` for compact dashboards.
- **Native Home Assistant experience**: automatic entity discovery by `domain.translation_key`, `<ha-form>` visual editor, light/dark and custom themes, English and Italian UI, keyboard and screen-reader support.

### Requirements
- Home Assistant 2025.1 or newer
- `Tasshack/dreame-vacuum` integration
- Enable `camera.<name>_map_data` (*Current map data*) for the interactive vector map

[0.1.11]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.11
[0.1.10]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.10
[0.1.9]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.9
[0.1.8]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.8
[0.1.7]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.7
[0.1.6]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.6
[0.1.5]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.5
[0.1.4]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.4
[0.1.3]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.3
[0.1.2]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.2
[0.1.1]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.1
[0.1.0]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.0
