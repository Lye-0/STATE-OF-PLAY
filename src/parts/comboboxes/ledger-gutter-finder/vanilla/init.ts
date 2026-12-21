import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ledger-gutter-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "仕訳の科目",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "科目名や用途で検索",
  "items": [
    {
      "value": "aurora",
      "label": "旅費交通費",
      "description": "電車・バス運賃",
      "badge": "601",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "消耗品費",
      "description": "文具や用紙の購入",
      "badge": "602",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "通信費",
      "description": "回線や郵便料金",
      "badge": "603",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "図書費",
      "description": "書籍や定期購読",
      "badge": "604",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "予備費",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
