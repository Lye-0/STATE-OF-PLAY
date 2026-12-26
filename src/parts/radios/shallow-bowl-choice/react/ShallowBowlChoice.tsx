'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "shallow-bowl-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "器の深さ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "浅皿",
      "description": "前菜",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "鉢",
      "description": "煮物",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "深鉢",
      "description": "汁物",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type ShallowBowlChoiceProps = FoundationProps;
/** 器の底に沿う弧が深さを伝える。 */
export default forwardRef<HTMLDivElement, ShallowBowlChoiceProps>(function ShallowBowlChoice(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
