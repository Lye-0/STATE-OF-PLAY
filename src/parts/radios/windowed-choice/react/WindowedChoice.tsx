'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "windowed-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "撮影比率",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "1:1",
      "description": "正方形",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "4:5",
      "description": "縦長",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "3:2",
      "description": "横長",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type WindowedChoiceProps = FoundationProps;
/** 比率に応じて変わる撮影窓。 */
export default forwardRef<HTMLDivElement, WindowedChoiceProps>(function WindowedChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
