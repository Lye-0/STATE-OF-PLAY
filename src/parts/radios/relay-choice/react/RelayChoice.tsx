'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "relay-choice",
  "kind": "radios",
  "variant": "relay",
  "label": "出力先",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Monitor",
      "description": "手元の画面",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Projector",
      "description": "大画面",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Both",
      "description": "同時出力",
      "badge": "03"
    }
  ]
};
export type RelayChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, RelayChoiceProps>(function RelayChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
