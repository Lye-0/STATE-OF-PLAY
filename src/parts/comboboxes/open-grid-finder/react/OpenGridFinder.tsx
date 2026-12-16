'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "open-grid-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "印刷サイズ",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "用紙名や寸法で検索",
  "items": [
    {
      "value": "aurora",
      "label": "はがき",
      "description": "100 × 148 mm",
      "badge": "POST",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "文庫本",
      "description": "105 × 148 mm",
      "badge": "A6",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "手帳",
      "description": "148 × 210 mm",
      "badge": "A5",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "雑誌",
      "description": "210 × 297 mm",
      "badge": "A4",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "ポスター",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type OpenGridFinderProps = FoundationProps;
/** 空いている二つの角で候補を保持する、開いた索引グリッド入力。縦に長い通常の行を廃止し、対角の離れた二つのL形と、記号/名称/種類の三段を実2列グリッドへ配置する。候補面を箱で囲わず、狭幅は同じ順の1列へ戻す。文字はactiveで動かさない。 */
export default forwardRef<HTMLDivElement, OpenGridFinderProps>(function OpenGridFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
