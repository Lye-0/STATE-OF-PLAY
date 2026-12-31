import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-popover",
  "kind": "hints",
  "variant": "compact",
  "label": "共有範囲",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "招待を受けたメンバーだけが閲覧できます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
