import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "sonar-index-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "観測点",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "海域や深度で検索",
  "items": [
    {
      "value": "aurora",
      "label": "知床沖",
      "description": "流氷域",
      "badge": "38 m",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "相模湾",
      "description": "大陸棚",
      "badge": "84 m",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "駿河湾",
      "description": "海底谷",
      "badge": "620 m",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "紀伊水道",
      "description": "沿岸域",
      "badge": "26 m",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "小笠原沖",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
