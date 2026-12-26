'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "loop-label-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "荷物のサイズ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "S",
      "description": "小物",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "M",
      "description": "衣類",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "L",
      "description": "家電",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type LoopLabelChoiceProps = FoundationProps;
/** 荷札の輪が締まってサイズを確定。 */
export default forwardRef<HTMLDivElement, LoopLabelChoiceProps>(function LoopLabelChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
