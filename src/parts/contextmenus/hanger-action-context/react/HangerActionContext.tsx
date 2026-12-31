'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HangerActionContextProps };
/** 三枚の生地見本を下げる。色見本を広げるときと同じように、見本の端から操作を選ぶ。 */
export default function HangerActionContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="hanger-action-context" />;
}
