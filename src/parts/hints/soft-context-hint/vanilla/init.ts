import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-context-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "下書きの扱い",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "公開するまで、下書きは作成者だけに表示されます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
