import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "border-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "サイトマップ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Index",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Studio",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "日本",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Tokyo",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Team"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
