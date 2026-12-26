'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "mercury-choice",
  "kind": "radios",
  "variant": "mercury",
  "label": "温度の単位",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Celsius",
      "description": "摂氏",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Kelvin",
      "description": "絶対温度",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Fahrenheit",
      "description": "華氏",
      "badge": "03"
    }
  ]
};
export type MercuryChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, MercuryChoiceProps>(function MercuryChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
