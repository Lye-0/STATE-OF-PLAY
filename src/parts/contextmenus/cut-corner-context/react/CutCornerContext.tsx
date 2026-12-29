'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CutCornerContextProps };
/** 切削した開口部をかたどった加工図。縦に積んだ工具の先へ細い光が走る。 */
export default function CutCornerContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="cut-corner-context" />;
}
