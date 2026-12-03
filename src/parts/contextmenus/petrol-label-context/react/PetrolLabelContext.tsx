'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetrolLabelContextProps };
/** 実shortcutを先頭の照合欄へ、操作名を広い本文へ置くメニュー。太いルーバーや別の支柱をなくし、実キーを端正に読む。 */
export default function PetrolLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="petrol-label-context" />;
}
