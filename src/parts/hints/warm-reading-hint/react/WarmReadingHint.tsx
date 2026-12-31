'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "warm-reading-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "読書モード",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "背景を暖色にすると、暗い場所で白い紙のまぶしさを抑えられます。"
};
export type WarmReadingHintProps = FoundationProps;
/** Warm Reading Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, WarmReadingHintProps>(function WarmReadingHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
