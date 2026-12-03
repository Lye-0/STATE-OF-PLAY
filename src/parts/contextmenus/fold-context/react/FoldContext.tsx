'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldContextProps };
/** 落ち着いた紫灰の実操作へ、滑らかな読取面が移るメニュー。金色の支柱や斜めの工作面を外し、流れる選択と広い字面で読む。 */
export default function FoldContext(props:ContextProps) {
 return <ContextView {...props} skin="fold-context" />;
}
