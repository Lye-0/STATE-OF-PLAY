import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folio-popover",
  "kind": "hints",
  "variant": "folio",
  "label": "版の比較",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "二つの版を選ぶと、追加と削除を行ごとに確認できます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
