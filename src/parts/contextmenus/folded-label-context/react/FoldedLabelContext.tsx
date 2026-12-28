'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldedLabelContextProps };
/** 向かい合う二列のラベルの端がめくれ、活字の足元に短い影を落とす。 */
export default function FoldedLabelContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="folded-label-context" />;
}
