import {mountDate} from '../../../../shared/foundation/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "appointment-card-calendar",
  "kind": "datepickers",
  "variant": "essential",
  "label": "来店日時",
  "description": "",
  "defaultValue": "2026-10-06T14:30",
  "mode": "datetime"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
