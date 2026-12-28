'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CrosshairActionContextProps };
/** 大きい動詞を起点にした黒い活字面。細い照準が次の語の左へ移る。 */
export default function CrosshairActionContext(props:ContextProps) {
 return <ContextView {...props} skin="crosshair-action-context" />;
}
