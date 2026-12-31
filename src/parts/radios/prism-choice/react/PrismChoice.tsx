'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "prism-choice",
  "kind": "radios",
  "variant": "prism",
  "label": "光学フィルター",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Crystal",
      "description": "無色透明",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Rose",
      "description": "暖色",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Indigo",
      "description": "寒色",
      "badge": "03"
    }
  ]
};
export type PrismChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, PrismChoiceProps>(function PrismChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
