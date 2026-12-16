'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ledger-gutter-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "仕訳の科目",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "科目名や用途で検索",
  "items": [
    {
      "value": "aurora",
      "label": "旅費交通費",
      "description": "電車・バス運賃",
      "badge": "601",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "消耗品費",
      "description": "文具や用紙の購入",
      "badge": "602",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "通信費",
      "description": "回線や郵便料金",
      "badge": "603",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "図書費",
      "description": "書籍や定期購読",
      "badge": "604",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "予備費",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type LedgerGutterFinderProps = FoundationProps;
/** 名称票と説明票を、空いた22pxの谷を跨ぐ二つの綴じ腕で対にする候補入力。単一矩形の中央の帯を廃止し、名前と説明にそれぞれ独立した紙の実外形と小口を与える。用途ごとの二票を対応させ、狭幅では二票を上から読み、左の共通の綴じへ収める。hoverやactiveで本文を動かさない。 */
export default forwardRef<HTMLDivElement, LedgerGutterFinderProps>(function LedgerGutterFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
