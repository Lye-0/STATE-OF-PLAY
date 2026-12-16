import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ribbon-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "ギフトの用途",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "贈る場面で検索",
  "items": [
    {
      "value": "aurora",
      "label": "誕生日",
      "description": "特別な一年の始まりに",
      "badge": "BIRTH",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "お礼",
      "description": "感謝の気持ちを添えて",
      "badge": "THANKS",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "結婚祝い",
      "description": "新しい門出に",
      "badge": "WEDDING",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "季節の挨拶",
      "description": "遠くのあの人へ",
      "badge": "SEASON",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "記念日",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
