import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folded-index-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "カタログ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "店舗",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "夏物",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "新作",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "バッグ",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Mini"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
