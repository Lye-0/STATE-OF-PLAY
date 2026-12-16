'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "sonar-index-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "観測点",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "海域や深度で検索",
  "items": [
    {
      "value": "aurora",
      "label": "知床沖",
      "description": "流氷域",
      "badge": "38 m",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "相模湾",
      "description": "大陸棚",
      "badge": "84 m",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "駿河湾",
      "description": "海底谷",
      "badge": "620 m",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "紀伊水道",
      "description": "沿岸域",
      "badge": "26 m",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "小笠原沖",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type SonarIndexFinderProps = FoundationProps;
/** 探査の円と検出点の関係を磨く候補入力。元の縦の検出軸を保持し、検索口の同心円と、候補ごとの検出点・短い戻り信号を同じ単位へ整える。吊り棒の実フレームにはせず、activeの候補だけ点の範囲を広げる。本文・caret・選択のcheckは固定する。 */
export default forwardRef<HTMLDivElement, SonarIndexFinderProps>(function SonarIndexFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
