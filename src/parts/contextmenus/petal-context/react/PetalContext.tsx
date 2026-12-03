'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetalContextProps };
/** 操作は細い葉型のキー、状態切替は対の丸い操作面として咲く、深い緑と珊瑚色のメニュー。 */
export default function PetalContext(props:ContextProps) {
 return <ContextView {...props} skin="petal-context" />;
}
