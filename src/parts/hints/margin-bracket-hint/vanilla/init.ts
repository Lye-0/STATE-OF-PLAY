import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "margin-bracket-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "余白の基準",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "製本する側には、綴じるための余白を追加します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
