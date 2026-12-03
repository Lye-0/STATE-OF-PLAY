'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldContextProps };
/** 実glyphの金色キーと、実操作名を載せた紫の読む羽根を対向させる。大型紙模型を離れ、操作そのものが一組の立体を作るメニュー。 */
export default function FoldContext(props:ContextProps) {
 return <ContextView {...props} skin="fold-context" />;
}
