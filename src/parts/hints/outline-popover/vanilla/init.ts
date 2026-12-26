import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "outline-popover",
  "kind": "hints",
  "variant": "outline",
  "label": "閲覧権限",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "閲覧者は内容を読めます。編集には追加の権限が必要です。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
