import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stapled-card-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "資料の形式",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "要約",
      "description": "2ページ",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "本文",
      "description": "8ページ",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "付録",
      "description": "4ページ",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
