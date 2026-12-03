'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetalContextProps };
/** 実行列と、対になった状態の操作面を穏やかに組むメニュー。葉の模型や強い二色を廃し、静かな曲面と状態の明瞭さを残す。 */
export default function PetalContext(props:ContextProps) {
 return <ContextView {...props} skin="petal-context" />;
}
