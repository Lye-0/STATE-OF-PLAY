'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "tabbed-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "表示するノート",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "日誌",
      "description": "今日の記録",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "着想",
      "description": "アイデア",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "資料",
      "description": "参照先",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type TabbedChoiceProps = FoundationProps;
/** 手帳の見出しが左端から差し込まれる。 */
export default forwardRef<HTMLDivElement, TabbedChoiceProps>(function TabbedChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
