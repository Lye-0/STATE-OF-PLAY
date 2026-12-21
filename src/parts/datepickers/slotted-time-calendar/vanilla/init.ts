import {mountDate} from '../../../../shared/foundation/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "slotted-time-calendar",
  "kind": "datepickers",
  "variant": "essential",
  "label": "集合時刻",
  "description": "",
  "defaultValue": "14:30",
  "mode": "time"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
