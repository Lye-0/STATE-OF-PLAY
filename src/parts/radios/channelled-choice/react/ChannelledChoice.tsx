'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "channelled-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "入力端子",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Mic",
      "description": "マイク",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Line",
      "description": "ライン",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "USB",
      "description": "デジタル",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type ChannelledChoiceProps = FoundationProps;
/** 入力端子に光の経路がつながる。 */
export default forwardRef<HTMLDivElement, ChannelledChoiceProps>(function ChannelledChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
