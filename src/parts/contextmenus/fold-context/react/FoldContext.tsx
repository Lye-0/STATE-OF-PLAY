'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldContextProps };
/** 見開きの案内状。一番上の二枚を開くとき、内側の綴じ目から色が広がる。 */
export default function FoldContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="fold-context" />;
}
