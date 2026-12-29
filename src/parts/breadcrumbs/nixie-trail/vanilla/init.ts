import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "nixie-trail",
  "kind": "breadcrumbs",
  "variant": "nixie",
  "label": "信号ログ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "NET",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "local",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "host",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "RX",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "041"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
