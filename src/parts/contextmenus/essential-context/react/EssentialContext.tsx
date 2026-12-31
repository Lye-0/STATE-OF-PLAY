'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as EssentialContextProps };
/** メモの行頭に編集の目印を置き、固定と削除を本文操作から離す。 */
export default function EssentialContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="essential-context" />;
}
