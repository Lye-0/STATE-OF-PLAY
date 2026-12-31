import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folio-choice",
  "kind": "radios",
  "variant": "folio",
  "label": "用紙の種類",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "画用紙",
      "description": "鉛筆と木炭",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "水彩紙",
      "description": "水彩絵の具",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "和紙",
      "description": "墨と筆",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
