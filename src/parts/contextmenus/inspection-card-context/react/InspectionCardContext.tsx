'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as InspectionCardContextProps };
/** 実対象の名を保持端へ残し、透明な操作プレートを横へ送る。選択したプレートの説明も、同じ検査窓へつながる。 */
export default function InspectionCardContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="inspection-card-context" />;
}
