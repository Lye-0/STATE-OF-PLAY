'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "catalogue-slot-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "所蔵品を探す",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "作品名や年代で検索",
  "items": [
    {
      "value": "aurora",
      "label": "朝の水面",
      "description": "ゼラチンシルバープリント",
      "badge": "1978",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "雨の街",
      "description": "リトグラフ",
      "badge": "1982",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "庭の記憶",
      "description": "油彩・麻布",
      "badge": "1996",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "余白",
      "description": "磁器",
      "badge": "2004",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "寄贈作品",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type CatalogueSlotFinderProps = FoundationProps;
/** 小口のある資料票を、横向きの引出し口へ差す候補入力。細い下影を廃止し、左右の共通の箱枠と各候補の全幅16pxの受け口を作る。紙の底10pxを溝の前面へ重ね、検索口も同じ小口の材へ接続する。読みとcaretは固定し、候補だけが局所スクロールする。 */
export default forwardRef<HTMLDivElement, CatalogueSlotFinderProps>(function CatalogueSlotFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
