'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SwitchContextProps };
/** 右端の縦長の二つのスイッチで設定を確認する。操作列から独立したつまみが左右に動く。 */
export default function SwitchContext(props:ContextProps) {
 return <ContextView {...props} skin="switch-context" />;
}
