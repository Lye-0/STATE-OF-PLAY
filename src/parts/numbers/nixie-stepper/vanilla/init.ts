import {mountNumber} from '../../../../shared/foundation/wayfinding/number';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "nixie-stepper",
  "kind": "numbers",
  "variant": "nixie",
  "label": "通電時間",
  "description": "",
  "defaultValue": 3,
  "min": 0,
  "max": 24,
  "step": 1,
  "unit": "時間"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountNumber(element, config, options); }
