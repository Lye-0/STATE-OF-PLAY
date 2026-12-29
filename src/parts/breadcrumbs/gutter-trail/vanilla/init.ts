import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "gutter-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "余白の研究",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "研究室",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "図案",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "設計",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "組版",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "余白"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
