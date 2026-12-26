'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "blueprint-choice",
  "kind": "radios",
  "variant": "blueprint",
  "label": "設計図の縮尺",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "1:10",
      "description": "詳細図",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "1:50",
      "description": "平面図",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "1:200",
      "description": "配置図",
      "badge": "03"
    }
  ]
};
export type BlueprintChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, BlueprintChoiceProps>(function BlueprintChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
