'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetrolLabelContextProps };
/** 短い信号灯を備えた工具列。キーの明暗と操作名が一緒に切り替わる。 */
export default function PetrolLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="petrol-label-context" />;
}
