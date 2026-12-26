'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "pebble-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "粒の大きさ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Fine",
      "description": "細粒",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Medium",
      "description": "中粒",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "Coarse",
      "description": "粗粒",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type PebbleChoiceProps = FoundationProps;
/** Pebble Choice: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, PebbleChoiceProps>(function PebbleChoice(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
