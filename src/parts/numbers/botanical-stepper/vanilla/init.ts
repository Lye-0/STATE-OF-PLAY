import {mountNumber} from '../../../../shared/foundation/wayfinding/number';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "botanical-stepper",
  "kind": "numbers",
  "variant": "botanical",
  "label": "苗の数",
  "description": "",
  "defaultValue": 3,
  "min": 0,
  "max": 24,
  "step": 1,
  "unit": "株"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountNumber(element, config, options); }
