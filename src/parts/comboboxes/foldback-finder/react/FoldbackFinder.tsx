'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "foldback-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "折り方",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "用途や折り数で検索",
  "items": [
    {
      "value": "aurora",
      "label": "二つ折り",
      "description": "案内状やメニュー",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "巻き三つ折り",
      "description": "リーフレット",
      "badge": "03",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "外三つ折り",
      "description": "料金表や地図",
      "badge": "03",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "観音折り",
      "description": "写真の見開き",
      "badge": "04",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "蛇腹折り",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type FoldbackFinderProps = FoundationProps;
/** 候補の後ろへ折り返した二面の縦ヒンジを持つ入力。各行の小さいピンク端を廃止し、本文の全高の16px斜め口から、後ろの24pxの折返しと外側6pxの背へつなぐ。activeでも折面の位置と文字は固定し、面の濃淡だけで探索先を示す。 */
export default forwardRef<HTMLDivElement, FoldbackFinderProps>(function FoldbackFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
