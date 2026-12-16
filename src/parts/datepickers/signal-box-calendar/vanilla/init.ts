import {mountDate} from '../../../../shared/foundation/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "signal-box-calendar",
  "kind": "datepickers",
  "variant": "essential",
  "label": "出発日時",
  "description": "",
  "defaultValue": "2026-10-06T09:00",
  "mode": "datetime"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
