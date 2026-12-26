'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "contour-choice",
  "kind": "radios",
  "variant": "contour",
  "label": "等高線の間隔",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "5m",
      "description": "市街地",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "20m",
      "description": "丘陵",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "100m",
      "description": "山地",
      "badge": "03"
    }
  ]
};
export type ContourChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, ContourChoiceProps>(function ContourChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
