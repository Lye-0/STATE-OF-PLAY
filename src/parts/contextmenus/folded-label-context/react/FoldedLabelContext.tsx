'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldedLabelContextProps };
/** 実行名と実shortcutを一つの静かな札面へ読むメニュー。紙の折り角や金色の縁を外し、補足の位置と余白で情報をまとめる。 */
export default function FoldedLabelContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="folded-label-context" />;
}
