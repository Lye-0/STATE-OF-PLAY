'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "rail-seat-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "出発時刻",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "08:20",
      "description": "各駅",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "09:15",
      "description": "急行",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "10:00",
      "description": "特急",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type RailSeatChoiceProps = FoundationProps;
/** 時刻に沿って路線の駅が点灯する。 */
export default forwardRef<HTMLDivElement, RailSeatChoiceProps>(function RailSeatChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
