'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SwitchContextProps };
/** 切り替えを右の独立したスイッチ列に置き、オンの面に色を留める。 */
export default function SwitchContext(props:ContextProps) {
 return <ContextView {...props} skin="switch-context" />;
}
