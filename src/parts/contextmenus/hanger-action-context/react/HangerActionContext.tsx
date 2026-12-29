'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HangerActionContextProps };
/** 長短の違う三枚の札を吊るす。移動先の札を右に残し、二つの状態を下に揃える。 */
export default function HangerActionContext(props:ContextProps) {
 return <ContextView {...props} skin="hanger-action-context" />;
}
