'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "library-drawer-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "資料の分類",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "地図",
      "description": "地形図",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "図録",
      "description": "展覧会",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "記録",
      "description": "調査報告",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type LibraryDrawerChoiceProps = FoundationProps;
/** 引き出しの金具が浮き上がる。 */
export default forwardRef<HTMLDivElement, LibraryDrawerChoiceProps>(function LibraryDrawerChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
