'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CompactRowContextProps };
/** 操作名を先頭に揃え、キーと状態だけを右に残した短い二列の文書ツール。 */
export default function CompactRowContext(props:ContextProps) {
 return <ContextView {...props} skin="compact-row-context" />;
}
