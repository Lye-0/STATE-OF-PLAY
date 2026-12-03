'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CutCornerContextProps };
/** 実操作の小口が選択でひらく、端を読むメニュー。子候補も同じ保持端からすべり出し、戻ると辺へ収まる。 */
export default function CutCornerContext(props:ContextProps) {
 return <ContextView {...props} skin="cut-corner-context" />;
}
