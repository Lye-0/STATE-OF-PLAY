'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldContextProps };
/** 選択した実操作の面がひらき、子候補を同じ小口から読むフォリオ。選択位置へ向かう薄い紙面の回転。 */
export default function FoldContext(props:ContextProps) {
 return <ContextView {...props} skin="fold-context" />;
}
