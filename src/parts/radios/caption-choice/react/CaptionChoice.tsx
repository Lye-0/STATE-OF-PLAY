'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "caption-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "字幕の位置",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "上端",
      "description": "上揃え",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "中央",
      "description": "中央揃え",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "下端",
      "description": "下揃え",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type CaptionChoiceProps = FoundationProps;
/** 字幕の基準線が指定位置に移る。 */
export default forwardRef<HTMLDivElement, CaptionChoiceProps>(function CaptionChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
