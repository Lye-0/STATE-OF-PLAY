import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "bookmark-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "読書を再開",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "章やページで検索",
  "items": [
    {
      "value": "aurora",
      "label": "序章",
      "description": "旅の支度",
      "badge": "008",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "第一章",
      "description": "海の見える道",
      "badge": "026",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "第二章",
      "description": "灯台の午後",
      "badge": "064",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "あとがき",
      "description": "次の季節へ",
      "badge": "118",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "資料編",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
