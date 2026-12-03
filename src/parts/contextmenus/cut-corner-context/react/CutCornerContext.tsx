'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CutCornerContextProps };
/** 実子階層だけが二列をつなぐメニュー。切り欠きや厚い赤紫のキーをなくし、静かな操作面と分岐の幅で階層を伝える。 */
export default function CutCornerContext(props:ContextProps) {
 return <ContextView {...props} skin="cut-corner-context" />;
}
