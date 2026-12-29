'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as GrooveActionContextProps };
/** 横一列のキーを小さな操作盤に収めた。カーソルのあるキーの記号を計器窓へ拡大する。 */
export default function GrooveActionContext(props:ContextProps) {
 return <ContextView {...props} skin="groove-action-context" />;
}
