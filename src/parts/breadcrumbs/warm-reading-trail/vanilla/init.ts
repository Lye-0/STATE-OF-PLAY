import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "warm-reading-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "読書履歴",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "蔵書",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "英語",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "小説",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Vol.2",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Part III"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
