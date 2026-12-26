'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "velvet-choice",
  "kind": "radios",
  "variant": "velvet",
  "label": "カーテンの生地",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Linen",
      "description": "薄手",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Cotton",
      "description": "中厚",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Velvet",
      "description": "遮光",
      "badge": "03"
    }
  ]
};
export type VelvetChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, VelvetChoiceProps>(function VelvetChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
