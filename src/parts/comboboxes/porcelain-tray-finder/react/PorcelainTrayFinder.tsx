'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "porcelain-tray-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "食器を選ぶ",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "器の種類や釉薬で検索",
  "items": [
    {
      "value": "aurora",
      "label": "平皿",
      "description": "白磁・直径 21 cm",
      "badge": "01",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "小鉢",
      "description": "青磁・直径 12 cm",
      "badge": "02",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "湯呑",
      "description": "粉引・容量 180 ml",
      "badge": "03",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "豆皿",
      "description": "染付・直径 8 cm",
      "badge": "04",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "花器",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type PorcelainTrayFinderProps = FoundationProps;
/** 二つの大きい楕円の持ち手へ、八角の浅い磁器トレーを接続する候補入力。角丸パネルと小側孔を廃止し、26pxの四つの斜め角、外へ40px張り出す84px高の握り輪、手前10pxの小口を主外形にする。持ち手の穴を読面で塞がず、候補は中央の一つの凹面へ固定する。 */
export default forwardRef<HTMLDivElement, PorcelainTrayFinderProps>(function PorcelainTrayFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
