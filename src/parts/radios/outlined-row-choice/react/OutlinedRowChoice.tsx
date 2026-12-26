'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "outlined-row-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "印刷面",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "片面",
      "description": "表のみ",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "両面",
      "description": "長辺とじ",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "両面",
      "description": "短辺とじ",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type OutlinedRowChoiceProps = FoundationProps;
/** 印刷面と綴じ方向を同じ行で照合。 */
export default forwardRef<HTMLDivElement, OutlinedRowChoiceProps>(function OutlinedRowChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
