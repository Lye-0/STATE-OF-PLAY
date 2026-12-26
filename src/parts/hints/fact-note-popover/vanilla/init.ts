import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "fact-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "計測の対象",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "同じ人が複数回訪問しても、期間内は一人として数えます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
