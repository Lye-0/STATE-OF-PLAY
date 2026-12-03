'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HangerActionContextProps };
/** 実操作の薄い面を小さな余白へ掛けるメニュー。支柱や厚い金色の枠を外し、わずかな揺れと軽い押し戻りで紙片の感覚を伝える。 */
export default function HangerActionContext(props:ContextProps) {
 return <ContextView {...props} skin="hanger-action-context" />;
}
