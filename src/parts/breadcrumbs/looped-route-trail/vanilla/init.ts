import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "looped-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "回遊路",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "庭園",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "桜園",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "小径",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "中庭",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "水辺"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
