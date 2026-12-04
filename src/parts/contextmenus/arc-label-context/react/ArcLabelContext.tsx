'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ArcLabelContextProps };
/** 実操作の帯が選択位置を中心にやわらかく曲がる。状態を保持した帯は読み位置へ戻り、選択の波が列を通る。 */
export default function ArcLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="arc-label-context" />;
}
