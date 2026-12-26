'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "aurora-choice",
  "kind": "radios",
  "variant": "aurora",
  "label": "夜空の撮影地",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Tromsø",
      "description": "海辺の灯り",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Abisko",
      "description": "湖の反射",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Kiruna",
      "description": "雪原",
      "badge": "03"
    }
  ]
};
export type AuroraChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, AuroraChoiceProps>(function AuroraChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
