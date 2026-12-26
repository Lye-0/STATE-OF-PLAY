import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ceramic-popover",
  "kind": "hints",
  "variant": "ceramic",
  "label": "器の取り扱い",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "急な温度変化を避け、室温に戻してから洗ってください。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
