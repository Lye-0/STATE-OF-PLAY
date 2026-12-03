'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as BookplateToolsContextProps };
/** 実操作の順序を小さな欄外番号へ揃え、二列の活字領域として読むメニュー。厚い選別櫛や大きな台紙を外し、実内容の格子へ戻す。 */
export default function BookplateToolsContext(props:ContextProps) {
 return <ContextView {...props} skin="bookplate-tools-context" />;
}
