'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "open-file-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "ファイル形式",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "PDF",
      "description": "閲覧用",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "SVG",
      "description": "編集用",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "PNG",
      "description": "画像",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type OpenFileChoiceProps = FoundationProps;
/** 選んだ形式の用紙の角がめくれる。 */
export default forwardRef<HTMLDivElement, OpenFileChoiceProps>(function OpenFileChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
