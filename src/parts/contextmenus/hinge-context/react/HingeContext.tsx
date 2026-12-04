'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HingeContextProps };
/** 操作・状態・補助操作の実グループが薄い翼としてひらく。選んだ面が手前へ向くヒンジ。 */
export default function HingeContext(props:ContextProps) {
 return <ContextView {...props} skin="hinge-context" />;
}
