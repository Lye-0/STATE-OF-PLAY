'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "plain-form-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "連絡方法",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "メール",
      "description": "登録先",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "電話",
      "description": "携帯番号",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "郵送",
      "description": "自宅",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type PlainFormChoiceProps = FoundationProps;
/** 項目ごとの余白で連絡方法を区切る。 */
export default forwardRef<HTMLDivElement, PlainFormChoiceProps>(function PlainFormChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
