'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CrosshairActionContextProps };
/** 実操作名そのものが選択の面になる。箱を外した字面が滑らかに整い、余白と小さな符号が読む位置をつなぐ。 */
export default function CrosshairActionContext(props:ContextProps) {
 return <ContextView {...props} skin="crosshair-action-context" />;
}
