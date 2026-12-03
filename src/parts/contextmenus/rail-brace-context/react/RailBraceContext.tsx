'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailBraceContextProps };
/** 実操作を二つの流れにずらした格子へ置くメニュー。筐体や溝の模型をなくし、実際の順序を余白と柔らかな面でたどる。 */
export default function RailBraceContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-brace-context" />;
}
