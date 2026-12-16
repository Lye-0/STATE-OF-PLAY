import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "porcelain-tray-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "食器を選ぶ",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "器の種類や釉薬で検索",
  "items": [
    {
      "value": "aurora",
      "label": "平皿",
      "description": "白磁・直径 21 cm",
      "badge": "01",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "小鉢",
      "description": "青磁・直径 12 cm",
      "badge": "02",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "湯呑",
      "description": "粉引・容量 180 ml",
      "badge": "03",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "豆皿",
      "description": "染付・直径 8 cm",
      "badge": "04",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "花器",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
