'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SoftResourceContextProps };
/** 状態を上下の独立した行で確認し、よく使う三つの操作は親指で届くタイルにまとめる。 */
export default function SoftResourceContext(props:ContextProps) {
 return <ContextView {...props} skin="soft-resource-context" />;
}
