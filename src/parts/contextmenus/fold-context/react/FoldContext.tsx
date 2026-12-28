'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldContextProps };
/** 紙の背を一列に通し、行を選ぶと端から薄い折り目が開く。 */
export default function FoldContext(props:ContextProps) {
 return <ContextView {...props} skin="fold-context" />;
}
