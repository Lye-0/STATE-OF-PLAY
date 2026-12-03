'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as BlueprintFileContextProps };
/** 実操作を小さな三列の読取格子へ組むメニュー。大きい側脚や片持ちの模型を外し、明るい面と実操作のまとまりで扱う。 */
export default function BlueprintFileContext(props:ContextProps) {
 return <ContextView {...props} skin="blueprint-file-context" />;
}
