'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "inset-choice",
  "kind": "radios",
  "variant": "inset",
  "label": "画像の表示",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Fit",
      "description": "全体を表示",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Fill",
      "description": "枠を埋める",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "Actual",
      "description": "原寸大",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type InsetChoiceProps = FoundationProps;
/** 画面への収まり方を三つの枠で比較。 */
export default forwardRef<HTMLDivElement, InsetChoiceProps>(function InsetChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
