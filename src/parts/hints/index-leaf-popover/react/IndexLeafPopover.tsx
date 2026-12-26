'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "index-leaf-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "章の移動",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "見出しを動かすと、その章に含まれる図版も一緒に移動します。"
};
export type IndexLeafPopoverProps = FoundationProps;
/** Index Leaf Popover: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, IndexLeafPopoverProps>(function IndexLeafPopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
