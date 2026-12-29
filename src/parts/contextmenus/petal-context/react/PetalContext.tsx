'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetalContextProps };
/** 上に二枚、下に三枚の花弁を合わせる。上の二枚は内側に、下の三枚は外側に丸く開く。 */
export default function PetalContext(props:ContextProps) {
 return <ContextView {...props} skin="petal-context" />;
}
