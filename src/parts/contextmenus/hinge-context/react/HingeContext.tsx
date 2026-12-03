'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HingeContextProps };
/** 実actionの銀色キーとcheckboxの保持スロットを分け、対象の状態と実行する操作を一つの小さなラックで照合するメニュー。 */
export default function HingeContext(props:ContextProps) {
 return <ContextView {...props} skin="hinge-context" />;
}
