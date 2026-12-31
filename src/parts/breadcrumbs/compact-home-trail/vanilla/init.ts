import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-home-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "ファイル",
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
      "label": "user",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "work",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "仕事",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "契約"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
