'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderRadio, mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "perforated-ballot",
  "kind": "radios",
  "variant": "soft",
  "label": "投票する作品",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "朝凪",
      "description": "写真",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "雨音",
      "description": "音楽",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "夕映",
      "description": "映像",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export type PerforatedBallotProps = FoundationProps;
/** 投票用紙の切取線に印が入る。 */
export default forwardRef<HTMLDivElement, PerforatedBallotProps>(function PerforatedBallot(props, ref) {
  return <FoundationWidget {...props} data-sheet="" ref={ref} config={config} renderContent={renderRadio} mountContent={mountRadio}/>;
});
