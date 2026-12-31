import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folio-trail",
  "kind": "breadcrumbs",
  "variant": "folio",
  "label": "書誌",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "書庫",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "人文",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "思想",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "批評",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "美学"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
