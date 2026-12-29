'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HingeContextProps };
/** 金具を軸に二つの面を開く。左に図面の入口、右に複写と移動、下に状態をまとめた。 */
export default function HingeContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="hinge-context" />;
}
