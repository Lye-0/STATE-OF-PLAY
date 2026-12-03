'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FacetContextProps };
/** 実際の操作片を小さなクロムの稜面で構成し、選択した読字面だけを朱色へ切り替えるメニュー。 */
export default function FacetContext(props:ContextProps) {
 return <ContextView {...props} skin="facet-context" />;
}
