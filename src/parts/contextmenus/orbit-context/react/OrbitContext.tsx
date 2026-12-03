'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as OrbitContextProps };
/** クリックした対象を囲んで実操作がひらくサテライト。階層先は親の位置から二枚の面へつながる。 */
export default function OrbitContext(props:ContextProps) {
 return <ContextView {...props} skin="orbit-context" />;
}
