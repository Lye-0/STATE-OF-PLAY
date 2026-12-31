'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "comparison-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "保存容量",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "5GB",
      "description": "個人",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "50GB",
      "description": "チーム",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "1TB",
      "description": "法人",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type ComparisonChoiceProps = FoundationProps;
/** プランごとの容量を大きな数字で横に比較。 */
export default forwardRef<HTMLDivElement, ComparisonChoiceProps>(function ComparisonChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
