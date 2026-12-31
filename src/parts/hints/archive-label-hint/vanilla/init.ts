import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "archive-label-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "保管期限",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "期限の前日に、所有者へ更新の案内を送ります。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
