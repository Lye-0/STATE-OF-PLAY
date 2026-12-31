'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "outline-choice",
  "kind": "radios",
  "variant": "outline",
  "label": "共有範囲",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "非公開",
      "description": "自分だけ",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "限定",
      "description": "チーム",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "公開",
      "description": "すべての人",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type OutlineChoiceProps = FoundationProps;
/** 公開範囲を説明付きの枠に収める。 */
export default forwardRef<HTMLDivElement, OutlineChoiceProps>(function OutlineChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
