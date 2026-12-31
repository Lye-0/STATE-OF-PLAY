'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "raised-caption-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "浮き出し加工",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "紙の裏から圧力をかけ、文字の輪郭を立体的に仕上げます。"
};
export type RaisedCaptionPopoverProps = FoundationProps;
/** Raised Caption Popover: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, RaisedCaptionPopoverProps>(function RaisedCaptionPopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
