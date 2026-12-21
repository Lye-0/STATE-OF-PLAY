import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "catalogue-slot-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "所蔵品を探す",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "作品名や年代で検索",
  "items": [
    {
      "value": "aurora",
      "label": "朝の水面",
      "description": "ゼラチンシルバープリント",
      "badge": "1978",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "雨の街",
      "description": "リトグラフ",
      "badge": "1982",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "庭の記憶",
      "description": "油彩・麻布",
      "badge": "1996",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "余白",
      "description": "磁器",
      "badge": "2004",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "寄贈作品",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
