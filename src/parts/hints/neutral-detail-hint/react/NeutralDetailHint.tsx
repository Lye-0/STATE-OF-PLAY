'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "neutral-detail-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "通知のまとめ",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "同じ会話の更新は一件にまとめて表示します。"
};
export type NeutralDetailHintProps = FoundationProps;
/** Neutral Detail Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, NeutralDetailHintProps>(function NeutralDetailHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
