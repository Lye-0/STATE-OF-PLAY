import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "bookend-note-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "見開き表示",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "表紙を単独で表示し、本文を左右の対で読み進めます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
