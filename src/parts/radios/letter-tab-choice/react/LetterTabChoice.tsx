'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "letter-tab-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "手紙の形式",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "私信",
      "description": "親しい人",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "招待状",
      "description": "お祝い",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "礼状",
      "description": "お礼",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type LetterTabChoiceProps = FoundationProps;
/** 封筒の折り返しが開く。 */
export default forwardRef<HTMLDivElement, LetterTabChoiceProps>(function LetterTabChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
