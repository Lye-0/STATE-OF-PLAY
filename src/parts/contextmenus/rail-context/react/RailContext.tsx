'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailContextProps };
/** 実際に子階層を持つ操作だけを横断するゲートへ、末端の実行を二列の黒い活字キーへ組む柑橘色のメニュー。 */
export default function RailContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-context" />;
}
