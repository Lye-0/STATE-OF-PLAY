import {mountDriveSlider} from '../../../../shared/drive-slider';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folio-range",
  "kind": "sliders",
  "variant": "folio",
  "label": "紙の厚さ",
  "description": "",
  "defaultValue": [
    24,
    78
  ],
  "min": 0,
  "max": 100,
  "step": 1,
  "unit": "%",
  "range": true
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDriveSlider(element, config, options); }
