'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FacetContextProps };
/** 絞り羽根を回す光学ダイヤル。三つのレンズに触れると光点が縁を沿い、選択位置に絞りが合う。 */
export default function FacetContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="facet-context" />;
}
