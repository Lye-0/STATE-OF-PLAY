'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "lgc-hints-lens",
  "kind": "hints",
  "variant": "essential",
  "label": "レンズの焦点",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "中央の被写体に合わせてから構図を調整します。"
};
export type LgcHintsLensProps = FoundationProps;
/** Lens Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, LgcHintsLensProps>(function LgcHintsLens(props, ref) {
  return <FoundationWidget {...props} className={`lgc-root ${props.className??''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
