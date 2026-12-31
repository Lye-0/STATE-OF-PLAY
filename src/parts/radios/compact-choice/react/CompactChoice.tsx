'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-choice",
  "kind": "radios",
  "variant": "compact",
  "label": "行間",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "狭い",
      "description": "1.2倍",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "標準",
      "description": "1.5倍",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "広い",
      "description": "2倍",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type CompactChoiceProps = FoundationProps;
/** 行間の選択肢をコンパクトに比較。 */
export default forwardRef<HTMLDivElement, CompactChoiceProps>(function CompactChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
