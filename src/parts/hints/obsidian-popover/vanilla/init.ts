import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "obsidian-popover",
  "kind": "hints",
  "variant": "obsidian",
  "label": "暗部の確認",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "黒に近い部分の階調を確認しながら明るさを調整します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
