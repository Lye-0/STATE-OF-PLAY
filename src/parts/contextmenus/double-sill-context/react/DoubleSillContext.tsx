'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as DoubleSillContextProps };
/** 実操作を読む背と、二つの保持状態を対にする。チェックを保持すると状態片が沈み、隣の読取面の傾きも落ち着く。 */
export default function DoubleSillContext(props:ContextProps) {
 return <ContextView {...props} skin="double-sill-context" />;
}
