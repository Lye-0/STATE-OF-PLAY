'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ThinStepContextProps };
/** 実分類の薄い面を順にひらく。段の小口と操作名が一続きになり、選択面が読む角度へ静かに向く。 */
export default function ThinStepContext(props:ContextProps) {
 return <ContextView {...props} skin="thin-step-context" />;
}
