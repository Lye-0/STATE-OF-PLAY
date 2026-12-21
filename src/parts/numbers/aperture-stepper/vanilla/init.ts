import {mountNumber} from '../../../../shared/foundation/wayfinding/number';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aperture-stepper",
  "kind": "numbers",
  "variant": "aperture",
  "label": "撮影枚数",
  "description": "",
  "defaultValue": 3,
  "min": 0,
  "max": 24,
  "step": 1,
  "unit": "枚"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountNumber(element, config, options); }
