'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailContextProps };
/** 実操作を静かな楕円の周囲へ置くメニュー。中央の実対象名を囲み、柔らかな選択と周回する微光で操作の空間を作る。 */
export default function RailContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-context" />;
}
