'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FacetContextProps };
/** 連続した銀灰色の面へ、ポインターに遅れて柔らかな反射が流れるメニュー。硬い稜や赤い選択をなくし、静かな金属の光と鮮明な文字で読む。 */
export default function FacetContext(props:ContextProps) {
 return <ContextView {...props} skin="facet-context" />;
}
