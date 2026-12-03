'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipcaseContextProps };
/** 実候補の薄いスリップが、選択した面を支える縦のスタック。前後の読み面も連動し、子候補は同じケースからひらく。 */
export default function SlipcaseContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="slipcase-context" />;
}
