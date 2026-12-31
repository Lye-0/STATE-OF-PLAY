import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "bookmark-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "栞",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "本棚",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "文学",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "小説",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "短編",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "夜間飛行"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
