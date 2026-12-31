'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ceramic-choice",
  "kind": "radios",
  "variant": "ceramic",
  "label": "器の釉薬",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "白磁",
      "description": "透き通る白",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "青磁",
      "description": "淡い青緑",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "鉄釉",
      "description": "深い褐色",
      "badge": "03"
    }
  ]
};
export type CeramicChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, CeramicChoiceProps>(function CeramicChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
