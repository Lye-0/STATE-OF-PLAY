'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "copper-choice",
  "kind": "radios",
  "variant": "copper",
  "label": "焙煎度",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Light",
      "description": "軽い酸味",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Medium",
      "description": "穏やかな甘み",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Dark",
      "description": "香ばしい余韻",
      "badge": "03"
    }
  ]
};
export type CopperChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, CopperChoiceProps>(function CopperChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
