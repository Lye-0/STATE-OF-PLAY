import {mountDate} from '../../../../shared/foundation/continuum/date';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "prism-calendar",
  "kind": "datepickers",
  "variant": "prism",
  "label": "上映日時",
  "description": "",
  "defaultValue": "2026-09-23T14:30",
  "mode": "datetime"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountDate(element, config, options); }
