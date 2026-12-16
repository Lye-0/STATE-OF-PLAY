'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "rail-mounted-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "取り付け部品",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "型番や用途で検索",
  "items": [
    {
      "value": "aurora",
      "label": "R-08",
      "description": "短い直線レール",
      "badge": "80 mm",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "R-24",
      "description": "標準レール",
      "badge": "240 mm",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "C-12",
      "description": "配線ガイド",
      "badge": "120 mm",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "S-04",
      "description": "端部ストッパー",
      "badge": "40 mm",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "R-60",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type RailMountedFinderProps = FoundationProps;
/** 一本のレールへ、二本の厚い支持腕で候補を留める入力。元の支柱と行面を保持し、14pxの三面レールと上下7pxの腕を、候補の左端へ12px重ねる。細い線から実保持へ整え、文字とcaretとcheckは固定する。 */
export default forwardRef<HTMLDivElement, RailMountedFinderProps>(function RailMountedFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
