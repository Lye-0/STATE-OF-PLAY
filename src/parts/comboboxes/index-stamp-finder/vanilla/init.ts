import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "index-stamp-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "配送方法",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "サービスや日数で検索",
  "items": [
    {
      "value": "aurora",
      "label": "普通郵便",
      "description": "お届けまで 2〜4 日",
      "badge": "通常",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "速達",
      "description": "翌日から翌々日",
      "badge": "優先",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "簡易書留",
      "description": "追跡と補償あり",
      "badge": "対面",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "ゆうパック",
      "description": "日時指定が可能",
      "badge": "荷物",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "国際郵便",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
