import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "rail-junction-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "乗換案内",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "東京",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "関東",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "神奈川",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "鎌倉",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "長谷"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
