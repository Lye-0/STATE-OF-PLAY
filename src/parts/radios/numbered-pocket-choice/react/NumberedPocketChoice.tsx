'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "numbered-pocket-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "ロッカー番号",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "12",
      "description": "上段",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "24",
      "description": "中段",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "36",
      "description": "下段",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type NumberedPocketChoiceProps = FoundationProps;
/** ロッカーの番号を主役にした鍵札。 */
export default forwardRef<HTMLDivElement, NumberedPocketChoiceProps>(function NumberedPocketChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
