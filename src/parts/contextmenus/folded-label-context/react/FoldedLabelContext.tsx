'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldedLabelContextProps };
/** 実操作名を保持する小口から読取面がひらく。親の名を端へ残し、子候補も同じ折りへ続くラベル・フォリオ。 */
export default function FoldedLabelContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="folded-label-context" />;
}
