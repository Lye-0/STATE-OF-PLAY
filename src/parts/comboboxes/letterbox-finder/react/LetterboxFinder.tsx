'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "letterbox-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "宛先の拠点",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "都市や部署で検索",
  "items": [
    {
      "value": "aurora",
      "label": "札幌",
      "description": "制作スタジオ",
      "badge": "CTS",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "東京",
      "description": "編集部",
      "badge": "HND",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "京都",
      "description": "製本工房",
      "badge": "KYO",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "福岡",
      "description": "配送センター",
      "badge": "FUK",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "那覇",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type LetterboxFinderProps = FoundationProps;
/** 薄く折った投入口と一つの底折りで郵便受けを示す候補一覧。太いアーチをなくし、候補の見出しと説明へ視線を戻す。 */
export default forwardRef<HTMLDivElement, LetterboxFinderProps>(function LetterboxFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
