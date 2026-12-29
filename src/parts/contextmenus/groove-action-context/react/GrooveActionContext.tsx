'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as GrooveActionContextProps };
/** 音の波形を刻んだキー配列。上端の表示窓にカーソル位置の記号を映し、押し込みで確定する。 */
export default function GrooveActionContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="groove-action-context" />;
}
