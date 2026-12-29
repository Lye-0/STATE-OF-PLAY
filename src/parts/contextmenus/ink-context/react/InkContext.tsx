'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as InkContextProps };
/** 墨の濃淡と文字の大小でたどる縦の索引。現在の操作の横に余白が開く。 */
export default function InkContext(props:ContextProps) {
 return <ContextView {...props} skin="ink-context" />;
}
