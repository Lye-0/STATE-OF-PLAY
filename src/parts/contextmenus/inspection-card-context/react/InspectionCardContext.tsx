'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as InspectionCardContextProps };
/** 実glyph・名前・shortcutを同じ照合軸へ揃える明色メニュー。大きな台紙や強い青の塗りをなくし、選択の薄い光と鮮明な字面を保つ。 */
export default function InspectionCardContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="inspection-card-context" />;
}
