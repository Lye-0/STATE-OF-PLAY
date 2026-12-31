'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "index-ribbon-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "読み始める章",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "序章",
      "description": "旅立ち",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "本編",
      "description": "街の記憶",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "終章",
      "description": "帰路",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type IndexRibbonChoiceProps = FoundationProps;
/** 章番号を印刷した栞が降りる。 */
export default forwardRef<HTMLDivElement, IndexRibbonChoiceProps>(function IndexRibbonChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
