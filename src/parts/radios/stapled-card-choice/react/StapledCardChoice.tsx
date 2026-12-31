'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stapled-card-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "資料の形式",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "要約",
      "description": "2ページ",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "本文",
      "description": "8ページ",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "付録",
      "description": "4ページ",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type StapledCardChoiceProps = FoundationProps;
/** 紙束を留める銀の針が傾く。 */
export default forwardRef<HTMLDivElement, StapledCardChoiceProps>(function StapledCardChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
