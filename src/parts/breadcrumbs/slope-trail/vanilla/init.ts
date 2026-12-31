import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "slope-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "山行記録",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "登山",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "入口",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "尾根",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "峠",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "山頂"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
