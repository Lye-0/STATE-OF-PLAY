import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-workspace-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "共有フォルダ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "共有",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "企画",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "春期",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "制作",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "画像"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
