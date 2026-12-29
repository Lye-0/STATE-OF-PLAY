'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetalContextProps };
/** 花弁の重なりをかたどった操作面。開く前は一輪、選ぶと小さな花が次の角度へ回る。 */
export default function PetalContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="petal-context" />;
}
