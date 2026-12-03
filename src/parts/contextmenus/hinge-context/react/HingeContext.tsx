'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HingeContextProps };
/** 実行する操作と状態を隣り合う二つの読取面へ分けるメニュー。金属の模型を外し、広い実行側と静かな状態側の関係で組む。 */
export default function HingeContext(props:ContextProps) {
 return <ContextView {...props} skin="hinge-context" />;
}
