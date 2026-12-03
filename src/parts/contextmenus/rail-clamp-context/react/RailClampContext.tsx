'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailClampContextProps };
/** 主要操作を一体の細い道具帯へ収め、実チェック状態と補助操作を下段へ分ける。 */
export default function RailClampContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-clamp-context" />;
}
