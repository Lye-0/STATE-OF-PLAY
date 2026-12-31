'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PlainDocumentContextProps };
/** 回覧する書類を一枚の用紙にまとめ、閲覧と控えの作成を最上段で対にする。 */
export default function PlainDocumentContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="plain-document-context" />;
}
