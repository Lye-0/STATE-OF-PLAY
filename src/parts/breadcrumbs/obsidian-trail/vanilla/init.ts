import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "obsidian-trail",
  "kind": "breadcrumbs",
  "variant": "obsidian",
  "label": "断層",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "地層",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "火山",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "岩石",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "石材",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "黒曜石"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
