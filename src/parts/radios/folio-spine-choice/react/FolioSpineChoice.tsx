'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folio-spine-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "版の選択",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "初版",
      "description": "原文",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "新版",
      "description": "新訳",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "文庫",
      "description": "解説付",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type FolioSpineChoiceProps = FoundationProps;
/** 選んだ本の背にだけ金の帯が入る。 */
export default forwardRef<HTMLDivElement, FolioSpineChoiceProps>(function FolioSpineChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
