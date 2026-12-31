import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "nixie-popover",
  "kind": "hints",
  "variant": "nixie",
  "label": "時刻の表示",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "現地の時刻に換算して表示します。日付をまたぐ場合は翌日と記します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
