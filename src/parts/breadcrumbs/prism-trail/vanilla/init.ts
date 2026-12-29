import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "prism-trail",
  "kind": "breadcrumbs",
  "variant": "prism",
  "label": "光学系",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "光学",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "実験",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "レンズ",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "分光",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "紫"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
