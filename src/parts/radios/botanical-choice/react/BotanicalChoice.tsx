'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "botanical-choice",
  "kind": "radios",
  "variant": "botanical",
  "label": "種をまく時期",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "春",
      "description": "三月から",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "夏",
      "description": "六月から",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "秋",
      "description": "九月から",
      "badge": "03"
    }
  ]
};
export type BotanicalChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, BotanicalChoiceProps>(function BotanicalChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
