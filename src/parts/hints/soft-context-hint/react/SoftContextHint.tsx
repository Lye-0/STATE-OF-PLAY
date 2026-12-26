'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-context-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "下書きの扱い",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "公開するまで、下書きは作成者だけに表示されます。"
};
export type SoftContextHintProps = FoundationProps;
/** Soft Context Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, SoftContextHintProps>(function SoftContextHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
