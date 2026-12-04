'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ChamferToolContextProps };
/** 主操作を手元の三つのツールとしてひらく。状態を保持する面は押し込まれ、補助操作は薄い側面へ残る。 */
export default function ChamferToolContext(props:ContextProps) {
 return <ContextView {...props} skin="chamfer-tool-context" />;
}
