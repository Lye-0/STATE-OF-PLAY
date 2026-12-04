'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as BookplateToolsContextProps };
/** 実対象を囲む活字のローズ。操作名そのものを辿り、選択した語の小さな組上げと保持の下線で読む。 */
export default function BookplateToolsContext(props:ContextProps) {
 return <ContextView {...props} skin="bookplate-tools-context" />;
}
