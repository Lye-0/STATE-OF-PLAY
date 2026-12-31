'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RibbonFileContextProps };
/** 織り糸が交差するリボン。押した帯だけに光沢が渡り、左右の操作をつなぐ。 */
export default function RibbonFileContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="ribbon-file-context" />;
}
