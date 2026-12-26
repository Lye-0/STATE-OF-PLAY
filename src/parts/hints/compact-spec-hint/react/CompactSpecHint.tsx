'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-spec-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "画像形式",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "透明な背景を残す場合は PNG を選びます。"
};
export type CompactSpecHintProps = FoundationProps;
/** Compact Spec Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, CompactSpecHintProps>(function CompactSpecHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
