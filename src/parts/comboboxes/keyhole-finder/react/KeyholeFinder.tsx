'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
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
export type KeyholeFinderProps = FoundationProps;
/** 検索口の鍵穴から、実際の鍵の形の候補を選ぶ入力。紫の標準リストを廃止し、64pxの穴のある頭と読む軸を18px重ね、軸の下に二つの12pxの歯の切口を作る。頭の中の記号は鍵の識別、本文と選択checkは軸の上へ固定する。 */
export default forwardRef<HTMLDivElement, KeyholeFinderProps>(function KeyholeFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
