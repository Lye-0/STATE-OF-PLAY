'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stepped-tile-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "展示フロア",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "1F",
      "description": "写真",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "2F",
      "description": "彫刻",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "3F",
      "description": "映像",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type SteppedTileChoiceProps = FoundationProps;
/** 階ごとに異なる高さの窓が点灯。 */
export default forwardRef<HTMLDivElement, SteppedTileChoiceProps>(function SteppedTileChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
