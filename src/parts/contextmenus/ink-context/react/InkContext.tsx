'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as InkContextProps };
/** 実操作名を活字と余白で読む静かなメニュー。図形や枠を増やさず、薄い罫と文字の強弱で選択を伝える。 */
export default function InkContext(props:ContextProps) {
 return <ContextView {...props} skin="ink-context" />;
}
