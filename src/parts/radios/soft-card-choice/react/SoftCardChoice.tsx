'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-card-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "通知頻度",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "毎回",
      "description": "即時",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "毎日",
      "description": "夜に集約",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "毎週",
      "description": "週末",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type SoftCardChoiceProps = FoundationProps;
/** 通知を受け取る間隔を並べて比較。 */
export default forwardRef<HTMLDivElement, SoftCardChoiceProps>(function SoftCardChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
