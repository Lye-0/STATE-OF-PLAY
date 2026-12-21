import {mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "keyhole-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "アクセス権限",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "権限名や操作で検索",
  "items": [
    {
      "value": "aurora",
      "label": "閲覧者",
      "description": "資料の表示のみ",
      "badge": "READ",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "レビュアー",
      "description": "コメントを追加",
      "badge": "NOTE",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "編集者",
      "description": "本文と画像を変更",
      "badge": "EDIT",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "管理者",
      "description": "メンバーと設定を管理",
      "badge": "ADMIN",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "所有者",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountCombobox(element, config, options); }
