// Entry point: registers the card, its map element, its editor and the tile card
// features (rooms, setting, station) with their editors.
//
// Home Assistant swaps window.customElements for a polyfilled registry while it
// starts; elements defined before that are unknown to the dashboard. So the
// elements are defined only once <home-assistant> (or <hc-main> when casting)
// exists, with a 30 s safety net for pages without either (the dev page).

import { CARD_TYPE, DreameCard, EDITOR_TYPE, VERSION } from "./card";
import { DreameCardEditor } from "./editor";
import { DreameCardMap } from "./map/map-view";
import {
  DreameRoomsFeature,
  DreameSettingFeature,
  DreameSettingFeatureEditor,
  DreameStationFeature,
  DreameStationFeatureEditor,
  FEATURE_ROOMS,
  FEATURE_SETTING,
  FEATURE_SETTING_EDITOR,
  FEATURE_STATION,
  FEATURE_STATION_EDITOR,
  supportsFeature,
} from "./features";

const MAP_TYPE = "frhome-dreame-card-map";

/** Defines every element in the registry in use now, once. */
function define() {
  const registry = window.customElements;
  const elements: Array<[string, CustomElementConstructor]> = [
    [MAP_TYPE, DreameCardMap],
    [EDITOR_TYPE, DreameCardEditor],
    [FEATURE_ROOMS, DreameRoomsFeature],
    [FEATURE_SETTING, DreameSettingFeature],
    [FEATURE_SETTING_EDITOR, DreameSettingFeatureEditor],
    [FEATURE_STATION, DreameStationFeature],
    [FEATURE_STATION_EDITOR, DreameStationFeatureEditor],
    [CARD_TYPE, DreameCard],
  ];
  for (const [name, element] of elements) if (!registry.get(name)) registry.define(name, element);
}

if (window.customElements.get("home-assistant") || window.customElements.get("hc-main")) {
  define();
} else {
  Promise.race([
    window.customElements.whenDefined("home-assistant"),
    window.customElements.whenDefined("hc-main"),
    new Promise((resolve) => setTimeout(resolve, 30000)),
  ]).then(define);
}

const w = window as any;
w.customCards = w.customCards || [];
if (!w.customCards.some((c: { type: string }) => c.type === CARD_TYPE)) {
  w.customCards.push({
    type: CARD_TYPE,
    name: "FRHOME Dreame Card",
    description: "FRHOME fork (L40 Ultra AE / Gen5): interactive vector map, cleaning, station, obstacles and maintenance.",
    preview: true,
    documentationURL: "https://github.com/FRHOME/dreame-vacuum-card",
  });
}

// Tile card features, offered for the robot's vacuum entity
w.customCardFeatures = w.customCardFeatures || [];
for (const feature of [
  { type: FEATURE_ROOMS, name: "FRHOME Dreame Card rooms", configurable: false },
  { type: FEATURE_SETTING, name: "FRHOME Dreame Card setting", configurable: true },
  { type: FEATURE_STATION, name: "FRHOME Dreame Card station", configurable: true },
]) {
  if (!w.customCardFeatures.some((f: { type: string }) => f.type === feature.type)) w.customCardFeatures.push({ ...feature, supported: supportsFeature });
}

console.info(`%c FRHOME-DREAME-CARD %c ${VERSION} `, "color: #fff; background: #0A84FF; font-weight: 600; border-radius: 4px 0 0 4px", "color: #0A84FF; font-weight: 600");
