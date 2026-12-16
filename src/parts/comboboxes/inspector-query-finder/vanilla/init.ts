import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "inspector-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "表示倍率",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "倍率や用途で検索",
  "items": [
    {
      "value": "aurora",
      "label": "25%",
      "description": "全体の構成を確認",
      "badge": "1:4",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "50%",
      "description": "見開きで比較",
      "badge": "1:2",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "100%",
      "description": "実際のピクセル寸法",
      "badge": "1:1",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "200%",
      "description": "細部を調整",
      "badge": "2:1",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "400%",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
