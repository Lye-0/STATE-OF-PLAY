'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "transit-choice",
  "kind": "radios",
  "variant": "transit",
  "label": "乗車区間",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "京都",
      "description": "東海道",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "金沢",
      "description": "北陸",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "松本",
      "description": "信州",
      "badge": "03"
    }
  ]
};
export type TransitChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, TransitChoiceProps>(function TransitChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
