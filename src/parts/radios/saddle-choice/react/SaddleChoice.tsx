'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "saddle-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "座席の位置",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "窓側",
      "description": "風景",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "中央",
      "description": "連席",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "通路側",
      "description": "移動",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type SaddleChoiceProps = FoundationProps;
/** 座席の背が起きて選択を支える。 */
export default forwardRef<HTMLDivElement, SaddleChoiceProps>(function SaddleChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
