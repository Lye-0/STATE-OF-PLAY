'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "plain-help-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "キーボード操作",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "Tab で次の項目へ移動し、Esc で閉じます。"
};
export type PlainHelpHintProps = FoundationProps;
/** Plain Help Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, PlainHelpHintProps>(function PlainHelpHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
