'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CrosshairActionContextProps };
/** 指している操作名を大きな活字で先読みする。上下キーでも照準と見出しが切り替わる。 */
export default function CrosshairActionContext(props:ContextProps) {
 return <ContextView {...props} skin="crosshair-action-context" />;
}
