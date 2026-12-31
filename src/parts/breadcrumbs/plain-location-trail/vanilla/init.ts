import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "plain-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "現在地",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "一覧",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "設計",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "図面",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "平面",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "北側"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
