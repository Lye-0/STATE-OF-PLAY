import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aurora-popover",
  "kind": "hints",
  "variant": "aurora",
  "label": "色域の確認",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "画面で見える色と印刷できる色には差があります。校正表示で比較できます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
