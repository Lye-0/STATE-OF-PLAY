'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FileJacketContextProps };
/** 表紙の見出しから小口の索引へ移る。選択中の見出しに紙の折り返しが現れる。 */
export default function FileJacketContext(props:ContextProps) {
 return <ContextView {...props} skin="file-jacket-context" />;
}
