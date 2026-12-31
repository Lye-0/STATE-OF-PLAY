import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "raised-caption-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "浮き出し加工",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "紙の裏から圧力をかけ、文字の輪郭を立体的に仕上げます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
