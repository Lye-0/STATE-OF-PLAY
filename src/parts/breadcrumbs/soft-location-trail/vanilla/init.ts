import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "プロジェクト",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Team",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "企画",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "進行",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "制作",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "夏号"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
