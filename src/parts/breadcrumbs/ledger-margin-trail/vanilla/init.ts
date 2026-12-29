import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ledger-margin-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "資産台帳",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "台帳",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "備品",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "関東",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "新宿",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Studio 04"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
