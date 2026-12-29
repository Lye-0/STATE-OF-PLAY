import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "separator-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "環境設定",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "設定",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "個人",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "認証",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "管理",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "鍵"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
