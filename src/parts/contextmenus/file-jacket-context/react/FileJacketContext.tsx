'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FileJacketContextProps };
/** 実対象名を左の小さな索引へ、実操作を右の広い面へ置くメニュー。大きなファイル模型をなくし、対象と操作の関係を読み幅で示す。 */
export default function FileJacketContext(props:ContextProps) {
 return <ContextView {...props} skin="file-jacket-context" />;
}
