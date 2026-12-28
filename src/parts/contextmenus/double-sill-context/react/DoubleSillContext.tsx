'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as DoubleSillContextProps };
/** 左右二枚の薄い扉が向かい合う。選択した側の内縁だけが浮く。 */
export default function DoubleSillContext(props:ContextProps) {
 return <ContextView {...props} skin="double-sill-context" />;
}
