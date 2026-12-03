'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldingDossierContextProps };
/** 実対象名と操作キーを一つのコバルトの差し口へ組み、現在の実メニューが折面から現れる構成。 */
export default function FoldingDossierContext(props:ContextProps) {
 return <ContextView {...props} skin="folding-dossier-context" />;
}
