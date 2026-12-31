'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "signpost-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "歩くルート",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "海岸",
      "description": "2km",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "森林",
      "description": "4km",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "尾根",
      "description": "6km",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type SignpostChoiceProps = FoundationProps;
/** 道標の先端に向かって線が伸びる。 */
export default forwardRef<HTMLDivElement, SignpostChoiceProps>(function SignpostChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
