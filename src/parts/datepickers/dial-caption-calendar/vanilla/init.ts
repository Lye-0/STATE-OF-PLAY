import {mountDate} from '../../../../shared/foundation/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "dial-caption-calendar",
  "kind": "datepickers",
  "variant": "essential",
  "label": "アラーム",
  "description": "",
  "defaultValue": "10:15",
  "mode": "time"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
