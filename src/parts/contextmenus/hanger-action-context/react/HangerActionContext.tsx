'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HangerActionContextProps };
/** 上から吊った三枚の札を指先でそろえる。切り替えは下段の二つの留め具に集約する。 */
export default function HangerActionContext(props:ContextProps) {
 return <ContextView {...props} skin="hanger-action-context" />;
}
