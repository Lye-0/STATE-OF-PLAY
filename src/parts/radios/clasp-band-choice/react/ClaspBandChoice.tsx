'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "clasp-band-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "製本方法",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "中綴じ",
      "description": "薄い冊子",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "平綴じ",
      "description": "資料集",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "糸綴じ",
      "description": "保存用",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type ClaspBandChoiceProps = FoundationProps;
/** 綴じひもが紙束の端に掛かる。 */
export default forwardRef<HTMLDivElement, ClaspBandChoiceProps>(function ClaspBandChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
