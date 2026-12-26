'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "tide-choice",
  "kind": "radios",
  "variant": "tide",
  "label": "波の周期",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "4秒",
      "description": "さざ波",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "8秒",
      "description": "うねり",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "12秒",
      "description": "大波",
      "badge": "03"
    }
  ]
};
export type TideChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, TideChoiceProps>(function TideChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
