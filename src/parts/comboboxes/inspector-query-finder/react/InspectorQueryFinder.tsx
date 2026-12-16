'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "inspector-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "表示倍率",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "倍率や用途で検索",
  "items": [
    {
      "value": "aurora",
      "label": "25%",
      "description": "全体の構成を確認",
      "badge": "1:4",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "50%",
      "description": "見開きで比較",
      "badge": "1:2",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "100%",
      "description": "実際のピクセル寸法",
      "badge": "1:1",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "200%",
      "description": "細部を調整",
      "badge": "2:1",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "400%",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type InspectorQueryFinderProps = FoundationProps;
/** 固定した三面の基準軸へ、候補ごとの目盛りの梁と一つの顎を差す照合入力。方眼と左右C括弧を廃止し、左の14pxの固定軸、軸へ10px接続する水平の目盛り梁、右の34px高の読み取り顎を作る。activeは照合する顎を明示し、確定checkは同じ顎の内側に固定、本文とcaretは動かさない。 */
export default forwardRef<HTMLDivElement, InspectorQueryFinderProps>(function InspectorQueryFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
