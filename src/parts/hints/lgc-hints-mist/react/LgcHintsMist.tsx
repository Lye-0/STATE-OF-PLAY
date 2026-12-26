'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "lgc-hints-mist",
  "kind": "hints",
  "variant": "soft",
  "label": "かすみの調整",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "遠景のコントラストを抑えると、奥行きが際立ちます。"
};
export type LgcHintsMistProps = FoundationProps;
/** Mist Hint: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, LgcHintsMistProps>(function LgcHintsMist(props, ref) {
  return <FoundationWidget {...props} className={`lgc-root ${props.className??''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
