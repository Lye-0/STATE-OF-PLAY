'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as LgcContextmenusMistProps };
/** 霧ガラスを上下に区切り、よく使う操作を二列に、設定を横長の行にまとめる。 */
export default function LgcContextmenusMist(props:ContextProps) {
 return <ContextView {...props} skin="lgc-contextmenus-mist" className={`lgc-root ${props.className??''}`} />;
}
