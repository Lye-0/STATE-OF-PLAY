import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "essential-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "パンくず",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Home",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "開発",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "構成",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "API",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "認証"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
