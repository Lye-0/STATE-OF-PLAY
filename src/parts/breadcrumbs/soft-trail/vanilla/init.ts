import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-trail",
  "kind": "breadcrumbs",
  "variant": "soft",
  "label": "場所",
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
      "label": "個人",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "保存",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "写真",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "旅行"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
