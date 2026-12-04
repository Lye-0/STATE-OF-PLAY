'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FacetContextProps };
/** 実操作が一枚の光学面の異なる窓になる。選択した窓へ光と曲率が寄り、二列の読取面が同じ焦点を支える。 */
export default function FacetContext(props:ContextProps) {
 return <ContextView {...props} skin="facet-context" />;
}
