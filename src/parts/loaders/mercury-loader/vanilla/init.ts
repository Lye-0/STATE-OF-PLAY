import {mountLoader} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "mercury-loader",
  "kind": "loaders",
  "variant": "mercury",
  "label": "",
  "description": "",
  "defaultValue": null,
  "content": "読み込み中…"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountLoader(element, config, options); }
