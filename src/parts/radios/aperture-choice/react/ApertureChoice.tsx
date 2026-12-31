'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "aperture-choice",
  "kind": "radios",
  "variant": "aperture",
  "label": "絞り値",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "F1.8",
      "description": "ポートレート",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "F4",
      "description": "日常の撮影",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "F11",
      "description": "遠景",
      "badge": "03"
    }
  ]
};
export type ApertureChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, ApertureChoiceProps>(function ApertureChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
