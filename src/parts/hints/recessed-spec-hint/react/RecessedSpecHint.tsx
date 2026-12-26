'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "recessed-spec-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "加工の深さ",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "表面から最も深い地点までの垂直距離を測ります。"
};
export type RecessedSpecHintProps = FoundationProps;
/** 一体のケースへ仕様の読み取り面を沈めたヒント。面の間にも不透明な下地を置き、背後の文字を透かさない。 */
export default forwardRef<HTMLDivElement, RecessedSpecHintProps>(function RecessedSpecHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
