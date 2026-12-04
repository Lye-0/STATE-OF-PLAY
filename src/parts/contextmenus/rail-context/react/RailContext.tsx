'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailContextProps };
/** 中心のノブを回して実候補を選ぶ。キーボードの選択も同じ回転に結びつくロータリー。 */
export default function RailContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-context" />;
}
