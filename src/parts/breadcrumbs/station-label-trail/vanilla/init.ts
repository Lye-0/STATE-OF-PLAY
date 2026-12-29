import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "station-label-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "駅名標",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "西口",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "乗換",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "橋",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "南線",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "終点"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
