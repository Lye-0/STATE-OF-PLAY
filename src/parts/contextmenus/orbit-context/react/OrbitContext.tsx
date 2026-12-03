'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as OrbitContextProps };
/** 静かな紫灰色の操作片が二つの流れへ分かれるメニュー。小さな浮遊と滑らかな押し戻りを持ち、長文は読みやすい連続面へ戻る。 */
export default function OrbitContext(props:ContextProps) {
 return <ContextView {...props} skin="orbit-context" />;
}
