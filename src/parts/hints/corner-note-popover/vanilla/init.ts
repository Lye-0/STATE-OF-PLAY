import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "corner-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "ページの角",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "角を折ったページは、しおり一覧からすぐに開けます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
