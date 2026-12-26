import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "plain-form-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "連絡方法",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "メール",
      "description": "登録先",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "電話",
      "description": "携帯番号",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "郵送",
      "description": "自宅",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
