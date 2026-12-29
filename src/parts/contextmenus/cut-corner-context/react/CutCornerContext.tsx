'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CutCornerContextProps };
/** 角を切った表札に文書名を掲げる。小さな操作キー三つを左に積み、設定を右側で読む。 */
export default function CutCornerContext(props:ContextProps) {
 return <ContextView {...props} skin="cut-corner-context" />;
}
