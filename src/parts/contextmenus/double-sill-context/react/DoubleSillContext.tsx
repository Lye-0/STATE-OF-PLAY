'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as DoubleSillContextProps };
/** 左右一対の展示計画。二枚の扉を左右に分け、対にした項目の内縁を照らす。 */
export default function DoubleSillContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="double-sill-context" />;
}
