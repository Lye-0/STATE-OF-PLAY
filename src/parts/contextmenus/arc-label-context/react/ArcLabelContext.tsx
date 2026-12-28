'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ArcLabelContextProps };
/** 弧を描く細い帯が選択位置に向かって伸びる。短い距離で上下の項目をたどれる。 */
export default function ArcLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="arc-label-context" />;
}
