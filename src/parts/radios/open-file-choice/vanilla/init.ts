import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "open-file-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "ファイル形式",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "PDF",
      "description": "閲覧用",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "SVG",
      "description": "編集用",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "PNG",
      "description": "画像",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
