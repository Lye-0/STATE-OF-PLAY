import {mountDate} from '../../../../shared/foundation/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "two-leaf-calendar",
  "kind": "datepickers",
  "variant": "essential",
  "label": "掲載期間",
  "description": "",
  "defaultValue": [
    "2026-10-06",
    "2026-10-09"
  ],
  "mode": "range"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
