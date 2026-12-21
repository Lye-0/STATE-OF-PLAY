import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "rail-mounted-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "取り付け部品",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "型番や用途で検索",
  "items": [
    {
      "value": "aurora",
      "label": "R-08",
      "description": "短い直線レール",
      "badge": "80 mm",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "R-24",
      "description": "標準レール",
      "badge": "240 mm",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "C-12",
      "description": "配線ガイド",
      "badge": "120 mm",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "S-04",
      "description": "端部ストッパー",
      "badge": "40 mm",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "R-60",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
