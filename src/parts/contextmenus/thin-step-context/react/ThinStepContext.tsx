'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ThinStepContextProps };
/** 実分類を細い行見出しとし、候補を罫線の小さな表で読む。 */
export default function ThinStepContext(props:ContextProps) {
 return <ContextView {...props} skin="thin-step-context" />;
}
