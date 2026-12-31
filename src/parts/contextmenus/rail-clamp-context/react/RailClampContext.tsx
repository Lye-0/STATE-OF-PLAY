'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailClampContextProps };
/** 治具で挟む二つの操作軸。長押しを必要とせず、押すと内側の二辺が狭まる。 */
export default function RailClampContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="rail-clamp-context" />;
}
