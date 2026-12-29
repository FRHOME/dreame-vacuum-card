// Styles of the card and its sheets — unified Apple Home / iOS / visionOS ("Maison") design language.
//
// Adapts automatically to Home Assistant themes ("Maison", "Active3 Glass", dark, light, custom)
// via CSS custom properties with Apple system tokens as defaults:
//   surface   var(--card-background-color, #1C1C1E)
//   fill      var(--maison-fill, rgba(118, 118, 128, 0.20))
//   accent    var(--primary-color, #0A84FF)
//   success   var(--success-color, #30D158)
//   warning   var(--warning-color, #FF9F0A)
//   error     var(--error-color, #FF453A)

import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    --card-font: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Segoe UI", Roboto, sans-serif);
    --card-accent: var(--primary-color, #0A84FF);
    --tile-color: var(--state-inactive-color, #8E8E93);
    --surface: var(--card-background-color, #1C1C1E);
    --surface-2: var(--maison-surface-2, color-mix(in srgb, var(--primary-text-color, #fff) 6%, var(--surface)));
    --map-bg: var(--maison-surface-2, color-mix(in srgb, var(--primary-text-color, #fff) 6%, var(--primary-background-color, #12151E)));
    --fill: var(--maison-fill, rgba(118, 118, 128, 0.20));
    --fill-strong: color-mix(in srgb, var(--primary-text-color, #fff) 10%, var(--fill));
    --hairline: var(--maison-border, color-mix(in srgb, var(--primary-text-color, #fff) 10%, transparent));
    --radius: 16px;
    --radius-sm: 12px;
  }
  ha-card {
    height: 100%;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 22px);
    background: var(--ha-card-background, var(--surface));
    border: var(--ha-card-border-width, 0px) solid var(--ha-card-border-color, transparent);
    box-shadow: var(--ha-card-box-shadow, none);
  }
  .card {
    padding: 0 12px 12px;
    container-type: inline-size;
    font-family: var(--card-font);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  .layout {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  @container (min-width: 560px) {
    .card {
      padding: 0 16px 16px;
    }
    .layout {
      gap: 12px;
    }
  }
  /* Responsive full / short label pair */
  .lbl-short {
    display: none;
  }
  @container (max-width: 479px) {
    .lbl-full {
      display: none;
    }
    .lbl-short {
      display: inline;
    }
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: transform 110ms ease, background 150ms ease, color 150ms ease, opacity 150ms ease;
  }
  button:active:not(:disabled) {
    transform: scale(0.97);
  }
  button:disabled {
    cursor: not-allowed;
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  [role="button"] {
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  [role="button"]:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
    border-radius: var(--radius-sm);
  }

  /* ---------------------------------------------------------- header (Apple Home tile) */
  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 60px;
    padding: 14px 2px 0;
    box-sizing: border-box;
  }
  .tile-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--radius-sm);
  }
  .tile-icon {
    position: relative;
    flex: none;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: var(--tile-color);
    --mdc-icon-size: 22px;
  }
  .tile-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--tile-color);
    opacity: 0.22;
    transition: opacity 180ms ease;
  }
  @media (hover: hover) and (pointer: fine) {
    .tile-main:hover .tile-icon::before {
      opacity: 0.32;
    }
  }
  .tile-icon > * {
    position: relative;
  }
  .tile-icon .badge {
    position: absolute;
    top: -2px;
    right: -2px;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--error-color, #FF453A);
    color: #fff;
    --mdc-icon-size: 11px;
    box-shadow: 0 0 0 2px var(--surface);
  }
  .tile-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .primary,
  .secondary {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .primary {
    font-size: 17px;
    font-weight: 700;
    line-height: 21px;
    letter-spacing: -0.3px;
  }
  .secondary {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    font-size: 13px;
    font-weight: 500;
    line-height: 17px;
    color: var(--secondary-text-color);
  }
  .secondary-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .secondary.cg {
    color: var(--card-accent);
    font-weight: 600;
  }
  .cg-ico {
    flex: none;
    --mdc-icon-size: 14px;
  }
  .battery {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    height: 32px;
    padding: 0 11px 0 8px;
    box-sizing: border-box;
    border-radius: 999px;
    background: var(--fill);
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 17px;
  }
  .battery ha-icon {
    color: var(--battery-color, var(--secondary-text-color));
  }

  /* ---------------------------------------------------------- alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .alert {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    border-radius: var(--radius);
    overflow: hidden;
    --alert-color: var(--info-color, #0A84FF);
  }
  .alert::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--alert-color);
    opacity: 0.16;
    pointer-events: none;
  }
  .alert > * {
    position: relative;
  }
  .alert > ha-icon {
    flex: none;
    color: var(--alert-color);
    --mdc-icon-size: 20px;
  }
  .alert-text {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    line-height: 18px;
  }
  .alert-title {
    font-weight: 600;
    color: var(--alert-color);
  }
  .alert.warning {
    --alert-color: var(--warning-color, #FF9F0A);
  }
  .alert.error {
    --alert-color: var(--error-color, #FF453A);
  }
  .alert .text-button {
    align-self: center;
  }

  /* ---------------------------------------------------------- chips (iOS pills) */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    padding: 0 13px 0 10px;
    box-sizing: border-box;
    border-radius: 999px;
    border: none;
    background: var(--fill);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
    --mdc-icon-size: 17px;
    overflow: hidden;
  }
  .chip ha-icon {
    color: var(--chip-color, var(--secondary-text-color));
  }
  .chip .label {
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .chip.active,
  .chip[aria-pressed="true"],
  .dialog-tabs .chip[aria-selected="true"] {
    background: color-mix(in srgb, var(--chip-color, var(--card-accent)) 22%, var(--surface));
    color: var(--chip-color, var(--card-accent));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--chip-color, var(--card-accent)) 42%, transparent);
  }
  .chip.active ha-icon,
  .chip[aria-pressed="true"] ha-icon,
  .dialog-tabs .chip[aria-selected="true"] ha-icon {
    color: var(--chip-color, var(--card-accent));
  }
  .chip > * {
    position: relative;
  }
  @media (hover: hover) and (pointer: fine) {
    button.chip:hover {
      background: var(--fill-strong);
    }
    button.chip.active:hover,
    button.chip[aria-pressed="true"]:hover {
      background: color-mix(in srgb, var(--chip-color, var(--card-accent)) 28%, var(--surface));
    }
  }

  /* ---------------------------------------------------------- status & live progress bar */
  .status {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .live-bar {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 38px;
    padding: 0 12px 2px;
    border-radius: 14px;
    background: var(--fill);
    overflow: hidden;
  }
  .live-metrics {
    flex: none;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .live-stat {
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    color: var(--primary-text-color);
    padding: 4px 2px;
    border-radius: 6px;
  }
  @media (hover: hover) and (pointer: fine) {
    .live-stat:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  }
  .live-stat.accent {
    color: var(--card-accent);
    font-weight: 700;
  }
  .live-sep {
    color: var(--secondary-text-color);
    opacity: 0.55;
    font-size: 12px;
  }
  .live-room {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 48%;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--surface) 64%, transparent);
    font-size: 12.5px;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
  }
  .live-room span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .live-room-dot {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--success-color, #30D158);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--success-color, #30D158) 32%, transparent);
  }
  .live-progress {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2.5px;
    background: color-mix(in srgb, var(--card-accent) 18%, transparent);
  }
  .live-progress-fill {
    height: 100%;
    background: var(--card-accent);
    transition: width 320ms ease;
  }

  /* ---------------------------------------------------------- map card (non-overlapping top/canvas/foot) */
  .map-wrap {
    display: flex;
    flex-direction: column;
    border-radius: 20px;
    overflow: hidden;
    background: var(--map-bg);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 8px 10px;
    border-bottom: 0.5px solid var(--hairline);
  }
  .map-head-start,
  .map-head-end {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .map-head .chip {
    height: 32px;
    padding: 0 11px 0 9px;
    font-size: 12.5px;
    --mdc-icon-size: 16px;
    background: color-mix(in srgb, var(--surface) 72%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-head .chip.active {
    background: color-mix(in srgb, var(--card-accent) 20%, var(--surface));
    color: var(--card-accent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--card-accent) 42%, transparent);
  }
  .map-canvas {
    position: relative;
    width: 100%;
    height: clamp(195px, calc(100cqw / var(--map-aspect, 1.25)), 270px);
  }
  @container (min-width: 560px) {
    .map-canvas {
      height: clamp(260px, calc(100cqw / var(--map-aspect, 1.25)), 420px);
    }
  }
  frhome-dreame-card-map {
    width: 100%;
    height: 100%;
  }
  .map-foot {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px 10px;
    border-top: 0.5px solid var(--hairline);
  }
  .map-hint {
    font-size: 12.5px;
    font-weight: 500;
    line-height: 17px;
    color: var(--secondary-text-color);
    padding: 2px 2px;
  }
  .map-sel-tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }
  .map-sel-tools .chip {
    height: 30px;
    padding: 0 10px 0 8px;
    font-size: 12px;
    --mdc-icon-size: 15px;
    background: color-mix(in srgb, var(--surface) 72%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-sel-tools .clear-chip {
    margin-left: auto;
    color: var(--secondary-text-color);
  }
  .chip.floor {
    position: relative;
    max-width: 160px;
    padding-right: 7px;
  }
  .chip.floor .chip-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.floor .chevron {
    flex: none;
    margin-left: -2px;
    color: var(--secondary-text-color);
  }
  .chip.floor select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  /* Bottom room strip: clean horizontal pill bar outside the map canvas */
  .map-rooms {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    user-select: none;
    -webkit-user-select: none;
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  .map-rooms[data-dragging],
  .map-rooms[data-dragging] * {
    cursor: grabbing;
  }
  .map-rooms[data-more-start] {
    --fade-start: 24px;
  }
  .map-rooms[data-more-end] {
    --fade-end: 24px;
  }
  .map-rooms::-webkit-scrollbar {
    display: none;
  }
  .map-rooms .chip {
    flex: none;
    height: 32px;
    padding: 0 11px 0 9px;
    font-size: 12.5px;
    --mdc-icon-size: 16px;
    background: color-mix(in srgb, var(--surface) 76%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 2px 10px color-mix(in srgb, var(--card-accent) 36%, transparent);
  }
  .map-rooms .chip[aria-pressed="true"] ha-icon,
  .map-rooms .chip[aria-current="true"] ha-icon {
    color: #fff;
  }
  .map-rooms .strip-label {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 10px 0 8px;
    box-sizing: border-box;
    border-radius: 999px;
    background: color-mix(in srgb, var(--surface) 64%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
    font-size: 12px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 15px;
  }
  @container (max-width: 480px) {
    .map-rooms .strip-label {
      padding: 0 8px;
    }
    .map-rooms .strip-label span {
      display: none;
    }
  }
  .map-rooms .chip.queued {
    background: color-mix(in srgb, var(--chip-color, var(--card-accent)) 20%, var(--surface));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--chip-color, var(--card-accent)) 45%, transparent);
  }
  .map-rooms .chip.done {
    opacity: 0.72;
  }
  .map-rooms .chip.done .order {
    background: var(--success-color, #30D158);
    color: #fff;
  }
  .map-rooms .order.check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    width: 18px;
    --mdc-icon-size: 12px;
  }
  .map-rooms .order.check ha-icon {
    color: currentColor;
  }
  .rooms .chip[aria-pressed="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: none;
  }
  .rooms .order,
  .map-rooms .order {
    flex: none;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--card-accent);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    line-height: 18px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .map-rooms .chip[aria-pressed="true"] .order,
  .map-rooms .chip[aria-current="true"] .order,
  .rooms .chip[aria-pressed="true"] .order {
    background: #fff;
    color: var(--card-accent);
  }
  .map-placeholder {
    position: relative;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 13px;
    --mdc-icon-size: 32px;
  }
  .map-note {
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  /* ---------------------------------------------------------- iOS segmented modes */
  .segmented {
    position: relative;
    display: flex;
    gap: 3px;
    padding: 3px;
    height: 44px;
    box-sizing: border-box;
    border-radius: 14px;
    background: var(--fill);
  }
  .option {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 11px;
    font-size: 13px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 18px;
    transition: background 140ms ease, color 140ms ease, box-shadow 140ms ease, transform 100ms ease;
  }
  @media (hover: hover) and (pointer: fine) {
    .option:hover:not([aria-checked="true"]) {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .option[aria-checked="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 2px 10px color-mix(in srgb, var(--card-accent) 34%, transparent);
  }
  .option span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 479px) {
    .segmented {
      height: 50px;
    }
    .option {
      flex-direction: column;
      gap: 2px;
      padding: 4px 2px;
      font-size: 10.5px;
      line-height: 12px;
      --mdc-icon-size: 17px;
    }
  }

  /* ---------------------------------------------------------- quick settings (borderless iOS tiles & compact live summary) */
  .quick {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  @container (min-width: 560px) {
    .quick {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
  }
  @container (max-width: 280px) {
    .quick {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .quick-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    min-width: 0;
    min-height: 50px;
    padding: 6px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    background: var(--fill);
    overflow: hidden;
    transition: background 150ms ease;
  }
  @container (max-width: 559px) {
    .quick-item:has(.slider) {
      grid-column: 1 / -1;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .quick-item:hover {
      background: var(--fill-strong);
    }
  }
  .quick-item:has(:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .quick-item > * {
    position: relative;
  }
  .quick-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-summary {
    display: flex;
    align-items: center;
    gap: 11px;
    width: 100%;
    min-height: 52px;
    padding: 9px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    background: var(--fill);
    text-align: start;
  }
  .quick-summary.accent {
    background: color-mix(in srgb, var(--card-accent) 14%, var(--surface));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--card-accent) 32%, transparent);
  }
  @media (hover: hover) and (pointer: fine) {
    .quick-summary:hover {
      background: var(--fill-strong);
    }
    .quick-summary.accent:hover {
      background: color-mix(in srgb, var(--card-accent) 20%, var(--surface));
    }
  }
  .quick-summary-ico {
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--card-accent) 18%, transparent);
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  .quick-summary-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .quick-summary-title {
    font-size: 13.5px;
    font-weight: 700;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-summary.accent .quick-summary-title {
    color: var(--card-accent);
  }
  .quick-summary-sub {
    font-size: 12px;
    font-weight: 500;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-summary-end {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--secondary-text-color);
  }
  .quick-lock {
    flex: none;
    opacity: 0.6;
    --mdc-icon-size: 14px;
  }
  .quick-chev {
    flex: none;
    opacity: 0.55;
    --mdc-icon-size: 18px;
  }
  .quick-item > .pill {
    position: static;
    max-width: 100%;
    height: 22px;
    padding: 0;
    background: none;
    justify-content: flex-start;
    text-align: start;
  }
  .quick-item > .pill::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .quick-item > .pill:focus-visible,
  .quick-item > .pill:has(select:focus-visible) {
    outline: none;
    box-shadow: none;
  }
  .quick-item .pill-value {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.1px;
  }
  .quick-item .stepper {
    height: 24px;
    background: none;
    justify-content: space-between;
  }
  .quick-item .stepper button {
    width: 28px;
    height: 24px;
  }
  .quick-item .slider {
    flex: none;
    height: 24px;
    gap: 8px;
  }
  .quick-item .slider input {
    min-width: 0;
    margin: 0;
  }
  .quick-item .slider-value {
    min-width: 24px;
    font-size: 14px;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .slider-value.wide {
    min-width: 72px;
    white-space: nowrap;
  }
  .quick-note {
    grid-column: 1 / -1;
  }

  /* ---------------------------------------------------------- shortcuts strip */
  .shortcuts-strip {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    user-select: none;
    -webkit-user-select: none;
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  .shortcuts-strip[data-dragging],
  .shortcuts-strip[data-dragging] * {
    cursor: grabbing;
  }
  .shortcuts-strip[data-more-start] {
    --fade-start: 28px;
  }
  .shortcuts-strip[data-more-end] {
    --fade-end: 28px;
  }
  .shortcuts-strip::-webkit-scrollbar {
    display: none;
  }
  .shortcuts-strip .chip {
    flex: none;
  }

  /* ---------------------------------------------------------- action buttons (Apple squircle) */
  .actions-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .live-apply-row,
  .actions {
    display: flex;
    gap: 8px;
  }
  .button {
    position: relative;
    overflow: hidden;
    z-index: 0;
    flex: 1 1 0;
    min-width: 0;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 14px;
    border-radius: 14px;
    background: var(--fill);
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.1px;
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  @media (hover: hover) and (pointer: fine) {
    .button:hover:not(:disabled) {
      background: var(--fill-strong);
    }
  }
  .button.primary {
    flex: 1 1 0;
    background: var(--card-accent);
    color: #fff;
    box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.24), 0 4px 14px color-mix(in srgb, var(--card-accent) 32%, transparent);
  }
  .button.live-apply {
    flex: 1 1 0;
    background: color-mix(in srgb, var(--success-color, #30D158) 22%, var(--surface));
    color: var(--success-color, #30D158);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--success-color, #30D158) 48%, transparent);
  }
  @media (hover: hover) and (pointer: fine) {
    .button.live-apply:hover:not(:disabled) {
      background: color-mix(in srgb, var(--success-color, #30D158) 30%, var(--surface));
    }
  }
  .button.live-cancel {
    color: var(--secondary-text-color);
  }
  @media (hover: hover) and (pointer: fine) {
    .button.primary:hover:not(:disabled) {
      background: color-mix(in srgb, #fff 8%, var(--card-accent));
    }
  }
  .button.icon {
    flex: 0 0 44px;
    padding: 0;
  }
  @container (max-width: 579px) {
    .button.wide-only {
      display: none;
    }
  }
  .button:disabled {
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
    opacity: 0.65;
  }
  .button.primary:disabled {
    background: var(--fill);
    color: var(--secondary-text-color);
    box-shadow: none;
    opacity: 0.7;
  }
  .button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---------------------------------------------------------- menu (iOS navigation tiles) */
  .menu {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 6px;
  }
  @container (max-width: 559px) {
    .menu {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .menu-item {
      background: var(--fill);
    }
  }
  .menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    padding: 9px 4px 8px;
    border-radius: 14px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: -0.05px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 20px;
    overflow: hidden;
  }
  .menu-item span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-item ha-icon {
    color: var(--primary-text-color);
  }
  @media (hover: hover) and (pointer: fine) {
    .menu-item:hover {
      background: var(--fill);
      color: var(--primary-text-color);
    }
  }
  .menu-item .dot {
    position: absolute;
    top: 6px;
    right: calc(50% - 17px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--warning-color, #FF9F0A);
    box-shadow: 0 0 0 2px var(--surface);
  }

  /* ---------------------------------------------------------- dialog (iOS / visionOS sheet) */
  dialog {
    width: min(580px, calc(100vw - 24px));
    max-height: min(86vh, 780px);
    padding: 0;
    border: none;
    overflow: hidden;
    border-radius: var(--ha-dialog-border-radius, 28px);
    background: var(--ha-dialog-surface-background, var(--surface));
    color: var(--primary-text-color);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.52), inset 0 0 0 0.5px rgba(255, 255, 255, 0.12);
    font-family: var(--card-font);
    -webkit-font-smoothing: antialiased;
  }
  dialog.tabbed {
    height: min(82vh, 740px);
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: dialog-in 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  @keyframes dialog-in {
    from {
      opacity: 0;
      transform: translateY(18px) scale(0.97);
    }
  }
  .dialog-header,
  .dialog-tabs {
    flex: none;
  }
  .dialog-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 18px 18px 10px 22px;
  }
  .dialog-header .icon-button {
    width: 34px;
    height: 34px;
    background: var(--fill);
    --mdc-icon-size: 20px;
  }
  .dialog-title {
    flex: 1;
    margin: 0;
    font-size: 21px;
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.4px;
  }
  .icon-button {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
  }
  @media (hover: hover) and (pointer: fine) {
    .icon-button:hover {
      background: var(--fill-strong);
      color: var(--primary-text-color);
    }
  }
  .dialog-content {
    flex: 1;
    overflow: auto;
    padding: 4px 20px 22px;
    overscroll-behavior: contain;
  }
  .dialog-tabs {
    position: relative;
    display: flex;
    gap: 6px;
    padding: 4px 18px 12px;
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 0.5px solid var(--hairline);
  }
  .dialog-tabs .chip {
    flex: none;
    height: 32px;
    font-size: 12.5px;
  }
  @media (max-width: 870px), (max-height: 500px) {
    dialog {
      width: 100vw;
      max-width: 100vw;
      margin: auto 0 0;
      max-height: 92vh;
      border-radius: 26px 26px 0 0;
      padding-bottom: var(--safe-area-inset-bottom, 0px);
    }
    dialog.tabbed {
      height: 86vh;
      height: 86dvh;
    }
    @keyframes dialog-in {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
  }

  /* ---------------------------------------------------------- sheet content (iOS Inset Grouped Lists) */
  .group,
  .dialog-content > .alert {
    margin-top: 16px;
  }
  .group-title {
    margin: 0 0 7px 6px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .group-rows {
    display: flex;
    flex-direction: column;
    background: var(--fill);
    border-radius: var(--radius);
    padding: 0 14px;
    overflow: hidden;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 50px;
    border-bottom: 0.5px solid var(--hairline);
  }
  .group-rows > .row:last-child {
    border-bottom: none;
  }
  .row-head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
  }
  .row-icon {
    flex: none;
    color: var(--card-accent);
    --mdc-icon-size: 21px;
  }
  .row-name {
    font-size: 14.5px;
    font-weight: 500;
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row-value {
    flex: none;
    max-width: 50%;
    text-align: end;
    font-size: 14px;
    font-weight: 500;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .note,
  .empty {
    margin: 8px 6px;
    font-size: 12.5px;
    line-height: 17px;
    color: var(--secondary-text-color);
  }

  /* select pill */
  .pill {
    position: relative;
    flex: none;
    max-width: 55%;
    height: 34px;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 0 8px 0 12px;
    box-sizing: border-box;
    border-radius: 10px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    overflow: hidden;
    cursor: pointer;
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .pill:hover {
      background: color-mix(in srgb, var(--surface) 82%, transparent);
    }
  }
  .pill:focus {
    outline: none;
  }
  .pill:focus-visible,
  .pill:has(select:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .pill > * {
    position: relative;
  }
  .pill-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13px;
    font-weight: 600;
  }
  .pill-chevron {
    flex: none;
    color: var(--secondary-text-color);
  }
  .pill select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }

  /* true iOS toggle switch (46x28, Apple Green #30D158 when ON) */
  .toggle {
    position: relative;
    flex: none;
    width: 46px;
    height: 28px;
    border-radius: 999px;
    background: rgba(120, 120, 128, 0.36);
    transition: background 180ms ease;
  }
  .toggle:active:not(:disabled) {
    transform: none;
  }
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .toggle.on {
    background: var(--success-color, #30D158);
  }
  .toggle.on .toggle-thumb {
    transform: translateX(18px);
    background: #ffffff;
  }

  /* stepper and slider */
  .stepper {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 34px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    overflow: hidden;
  }
  .stepper > * {
    position: relative;
  }
  .stepper button {
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .stepper button:hover:not(:disabled) {
      background: var(--fill);
    }
  }
  .stepper button:disabled {
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
  }
  .stepper-value {
    min-width: 40px;
    text-align: center;
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .slider {
    flex: 0 1 220px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .slider input {
    flex: 1;
    min-width: 80px;
    accent-color: var(--card-accent);
  }
  .slider-value {
    min-width: 44px;
    text-align: end;
    font-size: 13px;
    font-weight: 600;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .time {
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    border: none;
    border-radius: 10px;
    padding: 6px 10px;
    color-scheme: light dark;
  }

  /* text buttons */
  .text-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 34px;
    min-width: 34px;
    justify-content: center;
    padding: 0 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .text-button:hover {
      background: color-mix(in srgb, var(--card-accent) 14%, transparent);
    }
  }
  a.text-button {
    text-decoration: none;
  }
  .text-button.strong {
    background: var(--card-accent);
    color: #fff;
  }
  .confirm,
  .confirm-line {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .confirm-line {
    flex-wrap: wrap;
    font-size: 12.5px;
  }
  .confirm-line span {
    flex: 1;
  }

  /* progress bar */
  .bar {
    position: relative;
    height: 7px;
    border-radius: 999px;
    overflow: hidden;
    --bar-color: var(--card-accent);
  }
  .bar::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--bar-color);
    opacity: 0.2;
  }
  .bar-fill {
    position: relative;
    height: 100%;
    border-radius: inherit;
    background: var(--bar-color);
  }
  .bar.warning {
    --bar-color: var(--warning-color, #FF9F0A);
  }
  .bar.error {
    --bar-color: var(--error-color, #FF453A);
  }
  .progress-row {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 12.5px;
    padding: 10px 0;
  }

  /* station action tiles (borderless Apple tiles) */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
    gap: 8px;
    margin-top: 4px;
  }
  .action-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    min-height: 76px;
    padding: 12px 13px;
    box-sizing: border-box;
    border-radius: var(--radius);
    background: var(--fill);
    text-align: start;
    font-size: 13px;
    font-weight: 600;
    line-height: 17px;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  @media (hover: hover) and (pointer: fine) {
    .action-tile:hover {
      background: var(--fill-strong);
    }
  }
  .action-tile ha-state-icon,
  .action-tile ha-icon {
    color: var(--card-accent);
  }
  .action-tile.confirming {
    justify-content: space-between;
    grid-column: span 2;
    background: color-mix(in srgb, var(--warning-color, #FF9F0A) 16%, var(--surface));
  }
  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .floor-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(144px, 1fr));
    gap: 10px;
    margin-top: 6px;
  }
  .floor-card {
    display: flex;
    flex-direction: column;
    gap: 7px;
    padding: 9px;
    border-radius: var(--radius);
    background: var(--fill);
    text-align: start;
    cursor: pointer;
    color: var(--primary-text-color);
  }
  .floor-card.active {
    background: color-mix(in srgb, var(--card-accent) 18%, var(--surface));
    box-shadow: inset 0 0 0 1.5px var(--card-accent);
    cursor: default;
  }
  .floor-card img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    border-radius: 10px;
    background: var(--surface);
    display: block;
  }
  .floor-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    min-width: 0;
  }
  .floor-name {
    font-size: 13px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .floor-badge {
    font-size: 11px;
    font-weight: 700;
    color: var(--card-accent);
    flex: none;
  }

  /* maintenance: summary, ring gauges and consumable tiles */
  .ring {
    position: relative;
    flex: none;
    --tone: var(--success-color, #30D158);
  }
  .ring.warning {
    --tone: var(--warning-color, #FF9F0A);
  }
  .ring.error {
    --tone: var(--error-color, #FF453A);
  }
  .ring svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .ring-track {
    fill: none;
    stroke: var(--tone);
    stroke-opacity: 0.2;
  }
  .ring-value {
    fill: none;
    stroke: var(--tone);
    stroke-linecap: round;
  }
  .ring-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--tone);
    --mdc-icon-size: 22px;
  }
  .mt-summary {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 12px;
    padding: 16px;
    border-radius: 18px;
    overflow: hidden;
    --tone: var(--success-color, #30D158);
  }
  .mt-summary.warning {
    --tone: var(--warning-color, #FF9F0A);
  }
  .mt-summary.error {
    --tone: var(--error-color, #FF453A);
  }
  .mt-summary::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--tone);
    opacity: 0.14;
    pointer-events: none;
  }
  .mt-summary > * {
    position: relative;
  }
  .mt-summary-pct {
    font-size: 20px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .mt-summary-pct small {
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .mt-summary-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: 13px;
    line-height: 17px;
  }
  .mt-summary-title {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
    line-height: 22px;
  }
  .mt-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 8px;
  }
  .mt-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 13px;
    background: var(--fill);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .mt-tile.warning::before,
  .mt-tile.error::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--warning-color, #FF9F0A);
    opacity: 0.12;
    pointer-events: none;
  }
  .mt-tile.error::before {
    background: var(--error-color, #FF453A);
  }
  .mt-tile > * {
    position: relative;
  }
  .mt-tile-head {
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--radius-sm);
  }
  .mt-tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: 12.5px;
    line-height: 16px;
  }
  .mt-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 14px;
    font-weight: 600;
    line-height: 19px;
  }
  .mt-pct {
    font-size: 16px;
    font-weight: 700;
    line-height: 21px;
    font-variant-numeric: tabular-nums;
  }
  .mt-reset {
    align-self: flex-end;
  }
  .mt-confirm {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12.5px;
  }
  .mt-confirm .confirm {
    justify-content: flex-end;
  }
  .mt-meta {
    display: flex;
    flex-direction: column;
  }
  @media (max-width: 480px) {
    .mt-summary {
      gap: 12px;
      padding: 13px;
    }
    .mt-summary .ring {
      width: 56px !important;
      height: 56px !important;
    }
    .mt-summary-pct {
      font-size: 16px;
    }
    .mt-summary-title {
      font-size: 14.5px;
      line-height: 20px;
    }
    .mt-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      background: var(--fill);
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mt-tile {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 10px 6px 10px 12px;
      background: transparent;
      border-radius: 0;
    }
    .mt-tile + .mt-tile {
      border-top: 0.5px solid var(--hairline);
    }
    .mt-tile-head {
      flex: 1;
      min-width: 0;
    }
    .mt-tile .ring {
      width: 40px !important;
      height: 40px !important;
      --mdc-icon-size: 18px;
    }
    .mt-tile .ring-inner {
      --mdc-icon-size: 18px;
    }
    .mt-name {
      -webkit-line-clamp: 1;
    }
    .mt-meta {
      flex-direction: row;
      align-items: baseline;
      gap: 4px;
      white-space: nowrap;
    }
    .mt-pct {
      font-size: 12.5px;
      line-height: 16px;
      color: var(--primary-text-color);
    }
    .mt-meta .mt-time::before {
      content: "· ";
    }
    .mt-reset {
      align-self: center;
      min-width: 40px;
      min-height: 40px;
      padding: 0;
    }
    .mt-reset-label {
      display: none;
    }
    .mt-confirm {
      flex-basis: 100%;
      padding-right: 8px;
    }
  }

  /* rooms */
  .room-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }
  .room-card {
    background: var(--fill);
    border-radius: var(--radius);
    padding: 0 14px;
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 54px;
  }
  .room-dot {
    position: relative;
    flex: none;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--room-color);
    --mdc-icon-size: 18px;
  }
  .room-dot::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--room-color);
    opacity: 0.22;
  }
  .room-dot > * {
    position: relative;
  }
  .room-name {
    flex: 1;
    min-width: 0;
    font-size: 15px;
    font-weight: 600;
  }
  .order-badge {
    flex: none;
    min-width: 24px;
    height: 24px;
    padding: 0 7px;
    box-sizing: border-box;
    border-radius: 999px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    font-size: 12px;
    font-weight: 700;
    line-height: 24px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .room-order-btns {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
  .order-move {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 17px;
  }
  .order-move:disabled {
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
    opacity: 0.45;
  }
  @media (hover: hover) and (pointer: fine) {
    .order-move:hover:not(:disabled) {
      background: var(--fill-strong);
      color: var(--primary-text-color);
    }
  }
  .chevron {
    flex: none;
    color: var(--secondary-text-color);
    transition: transform 150ms ease;
  }
  .room-card.open .chevron {
    transform: rotate(180deg);
  }
  .room-card .group-rows {
    background: transparent;
    padding: 0;
    border-radius: 0;
    border-top: 0.5px solid var(--hairline);
  }

  /* remote control pad */
  .dpad {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 66px);
    grid-template-rows: repeat(3, 66px);
    gap: 8px;
    justify-content: center;
    margin: 18px auto;
    padding: 14px;
    width: max-content;
    border-radius: 50%;
    background: var(--fill);
    outline: none;
  }
  .dpad:focus-visible {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .dpad-btn,
  .dpad-stop {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    --mdc-icon-size: 28px;
  }
  .dpad-btn {
    background: var(--surface);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.24);
  }
  .dpad-btn.active {
    background: var(--card-accent);
    color: #fff;
  }
  .dpad-btn.forward { grid-area: 1 / 2; }
  .dpad-btn.left { grid-area: 2 / 1; }
  .dpad-stop {
    grid-area: 2 / 2;
    background: color-mix(in srgb, var(--error-color, #FF453A) 20%, transparent);
    color: var(--error-color, #FF453A);
  }
  .dpad-btn.right { grid-area: 2 / 3; }
  .dpad-btn.back { grid-area: 3 / 2; }
  .remote-row {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  /* history */
  .runs {
    display: flex;
    flex-direction: column;
    background: var(--fill);
    border-radius: var(--radius);
    padding: 0 14px;
  }
  .run {
    border-bottom: 0.5px solid var(--hairline);
    padding: 11px 0;
  }
  .run:last-child {
    border-bottom: none;
  }
  .run-head {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .run-icon {
    flex: none;
    --mdc-icon-size: 22px;
  }
  .run-icon.ok {
    color: var(--success-color, #30D158);
  }
  .run-icon.ko {
    color: var(--warning-color, #FF9F0A);
  }
  .run-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: 12.5px;
    line-height: 17px;
  }
  .run-date {
    font-size: 14.5px;
    font-weight: 600;
    line-height: 20px;
  }
  .run-map {
    display: block;
    width: 100%;
    margin-top: 10px;
    border-radius: 12px;
    background: var(--surface);
  }
  .obstacles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(144px, 1fr));
    gap: 10px;
    margin-top: 6px;
  }
  .obstacle {
    margin: 0;
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--fill);
  }
  .obstacle img,
  .obstacle-ph {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: var(--surface);
    color: var(--secondary-text-color);
  }
  .obstacle figcaption {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 10px;
    font-size: 12.5px;
    line-height: 16px;
  }

  /* ---------------------------------------------------------- wide cards (landscape tablets, wide dashboards) */
  @container (min-width: 900px) {
    .layout {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      grid-template-rows: auto auto auto minmax(220px, max-content);
      grid-auto-rows: auto;
      align-content: start;
      gap: 0 12px;
    }
    .layout > * {
      grid-column: 1 / -1;
      margin-top: 12px;
    }
    .layout > .tile {
      grid-area: 1 / 1 / auto / span 6;
      margin-top: 0;
    }
    .layout > .menu {
      grid-area: 1 / 7 / auto / -1;
      align-self: center;
      display: flex;
      justify-content: flex-end;
      gap: 2px;
      margin-top: 6px;
    }
    .menu-item {
      flex: 0 0 auto;
      min-width: 58px;
      padding-inline: 8px;
      background: transparent;
    }
    .menu-item .dot {
      right: calc(50% - 16px);
    }
    .layout > .status {
      grid-row: 2;
      margin-top: 8px;
    }
    .layout > .alerts {
      grid-row: 3;
      flex-flow: row wrap;
    }
    .alert {
      flex: 1 1 300px;
    }
    .layout > .map-wrap {
      grid-row: 4;
    }
    .map-canvas {
      height: clamp(300px, calc(100cqw / var(--map-aspect, 1.25)), max(300px, calc(100vh - 340px)));
    }
    .layout > .map-note {
      grid-row: 5;
    }
    .layout > .rooms {
      grid-row: 6;
    }
    .layout > .segmented {
      grid-area: 7 / 1 / auto / span 7;
      align-self: end;
    }
    .layout > .actions-wrap {
      grid-area: 7 / 8 / auto / -1;
      align-self: end;
    }
    .layout > .tools {
      grid-row: 8;
    }
    .layout > .shortcuts-strip {
      grid-row: 9;
    }
    .layout > .quick,
    .layout > .quick-summary {
      grid-row: 10;
    }
    .layout > .quick {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
    .layout:not(:has(> .map-wrap)) {
      grid-template-rows: none;
    }
    .layout:not(:has(> .menu)) > .tile {
      grid-column-end: -1;
    }
    .layout:not(:has(> .actions-wrap)) > .segmented {
      grid-column-end: -1;
    }
    .layout:not(:has(> .segmented)) > .actions-wrap {
      grid-column-start: 1;
    }
    :host([layout="panel"]) .layout {
      height: max(500px, calc(var(--screen-height, 100vh) - 16px - var(--safe-area-inset-bottom, 0px)));
      grid-template-rows: auto auto auto minmax(220px, 1fr);
    }
    :host([layout="panel"]) .map-wrap {
      min-height: 0;
    }
    :host([layout="panel"]) .map-canvas {
      flex: 1 1 0;
      height: auto;
      min-height: 220px;
    }
  }

  /* ---------------------------------------------------------- scheduler (iOS native look) */
  .sched-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 13px 14px;
    margin-top: 12px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--card-accent) 14%, var(--surface));
  }
  .sched-next {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    --mdc-icon-size: 22px;
  }
  .sched-next ha-icon {
    flex: none;
    color: var(--card-accent);
  }
  .sched-next-label {
    font-size: 11.5px;
    font-weight: 600;
    color: var(--secondary-text-color);
  }
  .sched-next-value {
    font-size: 14.5px;
    font-weight: 600;
    line-height: 1.3;
  }
  .sched-add {
    flex: none;
    height: 36px;
    padding: 0 15px;
    border-radius: 999px;
    font-size: 13px;
  }
  .sched-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 6px;
    padding: 30px 18px;
    border-radius: 18px;
    background: var(--fill);
    --mdc-icon-size: 36px;
    color: var(--secondary-text-color);
  }
  .sched-empty-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .sched-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sched-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--fill);
    transition: opacity 160ms ease, background 150ms ease;
  }
  .sched-card.disabled {
    opacity: 0.52;
  }
  .sched-card-main {
    flex: 1;
    min-width: 0;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sched-card-head {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .sched-time {
    font-size: 22px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.4px;
    line-height: 1;
  }
  .sched-days-mini {
    display: inline-flex;
    gap: 3px;
  }
  .sched-days-mini span {
    width: 21px;
    height: 21px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10.5px;
    font-weight: 700;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--surface) 60%, transparent);
  }
  .sched-days-mini span.on {
    background: var(--card-accent);
    color: #fff;
  }
  .sched-target {
    font-size: 13.5px;
    font-weight: 500;
    line-height: 1.3;
  }
  .sched-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .sched-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--surface) 58%, transparent);
    --mdc-icon-size: 13px;
  }
  .sched-card-right {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .sched-ed-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
  }
  .sched-ed-title {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
  }
  .sched-block {
    display: flex;
    flex-direction: column;
    gap: 11px;
    padding: 14px;
    border-radius: var(--radius);
    background: var(--fill);
  }
  .sched-time-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .sched-time-label {
    font-size: 15px;
    font-weight: 600;
  }
  .sched-time-input {
    font: inherit;
    font-size: 21px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    padding: 6px 13px;
    border-radius: 12px;
    border: none;
    background: color-mix(in srgb, var(--surface) 75%, transparent);
    color: var(--card-accent);
    color-scheme: light dark;
  }
  .sched-seg {
    position: relative;
    display: flex;
    gap: 3px;
    padding: 3px;
    min-height: 40px;
    box-sizing: border-box;
    border-radius: 12px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
  }
  .sched-seg-opt {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    padding: 6px 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 17px;
  }
  .sched-seg-opt[aria-checked="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--card-accent) 32%, transparent);
  }
  .sched-seg-opt span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sched-row {
    padding: 10px 0;
    min-height: 54px;
  }
  .sched-row-icon {
    flex: none;
    color: var(--card-accent);
    --mdc-icon-size: 21px;
  }
  .sched-row-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sched-row-label {
    font-size: 14.5px;
    font-weight: 500;
    line-height: 1.3;
    color: var(--primary-text-color);
  }
  .sched-row-sub {
    font-size: 12px;
    line-height: 1.35;
    color: var(--secondary-text-color);
  }
  .sched-slider {
    flex: 1 1 auto;
    width: 100%;
  }
  .sched-days-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .sched-day-btn {
    height: 36px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 600;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--surface) 60%, transparent);
  }
  .sched-day-btn[aria-pressed="true"] {
    background: var(--card-accent);
    color: #fff;
  }
  .sched-presets,
  .sched-rooms-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .sched-subrow {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .sched-alarm-cond {
    align-items: flex-start;
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .sched-alarm-cond .sched-row-text {
    gap: 8px;
  }
  .sched-hint {
    margin: 12px 6px 0;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--warning-color, #FF9F0A);
  }
  .sched-footer {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 16px;
  }
  .sched-footer .button {
    flex: 1 1 120px;
    height: 44px;
  }
  .sched-footer .button.danger {
    flex: 0 1 auto;
    background: color-mix(in srgb, var(--error-color, #FF453A) 16%, transparent);
    color: var(--error-color, #FF453A);
  }
  .sched-footer .button.danger.confirming {
    background: var(--error-color, #FF453A);
    color: #fff;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`;

/** Frosted-glass iOS option menu & obstacle popover, shared by the card and the tile card features. */
export const menuStyles = css`
  .select-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 6px;
    min-width: 170px;
    max-width: min(290px, calc(100vw - 16px));
    max-height: min(320px, calc(100vh - 16px));
    overflow: auto;
    box-sizing: border-box;
    border: none;
    border-radius: 18px;
    background: color-mix(in srgb, var(--card-background-color, #1C1C1E) 88%, transparent);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    color: var(--primary-text-color);
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.44), inset 0 0 0 0.5px rgba(255, 255, 255, 0.14);
    font-family: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", Roboto, sans-serif);
  }
  .obstacle-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: none;
    border-radius: 20px;
    background: color-mix(in srgb, var(--card-background-color, #1C1C1E) 90%, transparent);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    color: var(--primary-text-color);
    box-shadow: 0 16px 44px rgba(0, 0, 0, 0.46), inset 0 0 0 0.5px rgba(255, 255, 255, 0.14);
    overflow: hidden;
    font-family: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", Roboto, sans-serif);
  }
  .obstacle-pop:popover-open,
  .select-menu:popover-open {
    animation: menu-in 160ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .obstacle-photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: rgba(118, 118, 128, 0.2);
  }
  .obstacle-photo.none {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 32px;
  }
  .obstacle-info {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 12px 14px;
    font-size: 12.5px;
    line-height: 17px;
  }
  .obstacle-info strong {
    font-size: 14.5px;
    font-weight: 600;
    line-height: 20px;
  }
  .obstacle-action {
    align-self: flex-start;
    margin-top: 4px;
    padding: 0 10px;
    min-height: 30px;
    --mdc-icon-size: 16px;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-6px) scale(0.98);
    }
  }
  .menu-option {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 42px;
    padding: 0 12px;
    box-sizing: border-box;
    border-radius: 12px;
    text-align: start;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .menu-option:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  }
  .menu-option:focus-visible {
    outline: none;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .menu-option[aria-selected="true"] {
    color: var(--card-accent, #0A84FF);
    font-weight: 600;
    background: color-mix(in srgb, var(--card-accent, #0A84FF) 16%, transparent);
  }
  .menu-check {
    flex: none;
    visibility: hidden;
  }
  .menu-option[aria-selected="true"] .menu-check {
    visibility: visible;
  }
`;
