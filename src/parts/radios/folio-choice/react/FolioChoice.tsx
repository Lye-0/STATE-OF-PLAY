'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folio-choice",
  "kind": "radios",
  "variant": "folio",
  "label": "用紙の種類",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "画用紙",
      "description": "鉛筆と木炭",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "水彩紙",
      "description": "水彩絵の具",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "和紙",
      "description": "墨と筆",
      "badge": "03"
    }
  ]
};
export type FolioChoiceProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, FolioChoiceProps>(function FolioChoice(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
