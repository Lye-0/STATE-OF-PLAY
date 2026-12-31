'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "読み上げ速度",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "0.75×",
      "description": "ゆっくり",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "1.0×",
      "description": "標準",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "1.5×",
      "description": "速い",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type SoftChoiceProps = FoundationProps;
/** 倍速表示にアクセントを置く読み上げ設定。 */
export default forwardRef<HTMLDivElement, SoftChoiceProps>(function SoftChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
