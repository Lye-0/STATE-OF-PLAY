'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ChamferToolContextProps };
/** 二つの大型キーを持つ小さな操作卓。押すとキーの厚みが減り、切り替えの状態は上端の光で読める。 */
export default function ChamferToolContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="chamfer-tool-context" />;
}
