'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "nixie-choice",
  "kind": "radios",
  "variant": "nixie",
  "label": "点灯時間",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "15分",
      "description": "短時間",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "30分",
      "description": "標準",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "60分",
      "description": "長時間",
      "badge": "03"
    }
  ]
};
export type NixieChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, NixieChoiceProps>(function NixieChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
