import {mountDate} from '../../../../shared/foundation/continuum/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tide-calendar",
  "kind": "datepickers",
  "variant": "tide",
  "label": "出航日時",
  "description": "",
  "defaultValue": "2026-09-23T14:30",
  "mode": "datetime"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
