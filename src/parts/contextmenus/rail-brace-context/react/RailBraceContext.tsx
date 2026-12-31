'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailBraceContextProps };
/** 分岐するサイトマップ。階層を開くキーを縦長の枝にして、移動先を右へ示す。 */
export default function RailBraceContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="rail-brace-context" />;
}
