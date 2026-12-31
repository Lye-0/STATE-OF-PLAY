import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "current-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "現在の場所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "ホーム",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "制作",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "素材",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "音楽",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "原曲"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
