import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stitched-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "生地を探す",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "織り方や素材で検索",
  "items": [
    {
      "value": "aurora",
      "label": "リネン",
      "description": "麻のさらりとした手触り",
      "badge": "LINEN",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "ツイル",
      "description": "綿の緻密な綾織り",
      "badge": "TWILL",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "メルトン",
      "description": "厚手のウール",
      "badge": "WOOL",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "シフォン",
      "description": "軽い透け感のある絹",
      "badge": "SILK",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "別珍",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
