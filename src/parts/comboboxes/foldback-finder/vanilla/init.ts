import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "foldback-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "折り方",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "用途や折り数で検索",
  "items": [
    {
      "value": "aurora",
      "label": "二つ折り",
      "description": "案内状やメニュー",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "巻き三つ折り",
      "description": "リーフレット",
      "badge": "03",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "外三つ折り",
      "description": "料金表や地図",
      "badge": "03",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "観音折り",
      "description": "写真の見開き",
      "badge": "04",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "蛇腹折り",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
