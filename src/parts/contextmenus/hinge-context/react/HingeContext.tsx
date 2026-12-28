'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HingeContextProps };
/** 中央の継ぎ目を境に操作と切り替えを分ける。選択した側の金具が立ち上がる。 */
export default function HingeContext(props:ContextProps) {
 return <ContextView {...props} skin="hinge-context" />;
}
