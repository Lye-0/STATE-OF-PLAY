'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as IndexPocketContextProps };
/** 折り畳んだ地図から行き先を引き出す。地図の見出しに選んだ操作とキーが浮かぶ。 */
export default function IndexPocketContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="index-pocket-context" />;
}
