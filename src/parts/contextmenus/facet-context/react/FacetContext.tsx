'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FacetContextProps };
/** 二列の小さなレンズに照明が映る。焦点を合わせた面だけ輪郭が濃くなる。 */
export default function FacetContext(props:ContextProps) {
 return <ContextView {...props} skin="facet-context" />;
}
