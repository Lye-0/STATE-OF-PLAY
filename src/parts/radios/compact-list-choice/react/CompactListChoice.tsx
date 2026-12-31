'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-list-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "並び順",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "新着順",
      "description": "追加日",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "名前順",
      "description": "五十音",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "使用順",
      "description": "最終利用",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type CompactListChoiceProps = FoundationProps;
/** 一覧の並び順を端のチェックで確認。 */
export default forwardRef<HTMLDivElement, CompactListChoiceProps>(function CompactListChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
