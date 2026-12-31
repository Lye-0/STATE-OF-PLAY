'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "suspended-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "照明の高さ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Low",
      "description": "手元",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Mid",
      "description": "食卓",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "High",
      "description": "天井",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type SuspendedChoiceProps = FoundationProps;
/** 吊り下げた照明の光が選択位置で広がる。 */
export default forwardRef<HTMLDivElement, SuspendedChoiceProps>(function SuspendedChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
