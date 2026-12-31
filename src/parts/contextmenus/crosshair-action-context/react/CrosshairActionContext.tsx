'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CrosshairActionContextProps };
/** 活字を主役にした組版見本。フォーカスを送ると大きな動詞が入れ替わり、放射状の印が回る。 */
export default function CrosshairActionContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="crosshair-action-context" />;
}
