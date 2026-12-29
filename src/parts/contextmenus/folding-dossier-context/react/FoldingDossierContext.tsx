'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldingDossierContextProps };
/** 資料をまとめる綴じ具と背表紙。主操作を左の大きな面に据え、出典と状態を右で読む。 */
export default function FoldingDossierContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="folding-dossier-context" />;
}
