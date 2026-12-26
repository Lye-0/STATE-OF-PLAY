'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "lgc-radios-lens",
  "kind": "radios",
  "variant": "essential",
  "label": "ガラスの仕上げ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Clear",
      "description": "透明",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Frost",
      "description": "すりガラス",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "Smoke",
      "description": "着色",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type LgcRadiosLensProps = FoundationProps;
/** Lucent Choice: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, LgcRadiosLensProps>(function LgcRadiosLens(props, ref) {
  return <FoundationWidget {...props} className={`lgc-root ${props.className??''}`} ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
