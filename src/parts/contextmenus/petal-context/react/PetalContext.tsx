'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetalContextProps };
/** 操作面そのものが花弁のようにひらく。選択で角度がほどけ、保持された状態は内側へ落ち着く小さなアセンブリ。 */
export default function PetalContext(props:ContextProps) {
 return <ContextView {...props} skin="petal-context" />;
}
