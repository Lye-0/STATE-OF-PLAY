import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "open-grid-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "印刷サイズ",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "用紙名や寸法で検索",
  "items": [
    {
      "value": "aurora",
      "label": "はがき",
      "description": "100 × 148 mm",
      "badge": "POST",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "文庫本",
      "description": "105 × 148 mm",
      "badge": "A6",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "手帳",
      "description": "148 × 210 mm",
      "badge": "A5",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "雑誌",
      "description": "210 × 297 mm",
      "badge": "A4",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "ポスター",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
