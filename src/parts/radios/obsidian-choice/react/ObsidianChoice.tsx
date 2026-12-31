'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "obsidian-choice",
  "kind": "radios",
  "variant": "obsidian",
  "label": "画面の明るさ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Dim",
      "description": "読書用",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Night",
      "description": "暗室用",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Black",
      "description": "有機EL",
      "badge": "03"
    }
  ]
};
export type ObsidianChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, ObsidianChoiceProps>(function ObsidianChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
