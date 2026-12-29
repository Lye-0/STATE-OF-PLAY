'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as BookplateToolsContextProps };
/** 中心から開く蔵書印を朱で押した装丁。扉の形の主操作と、小さな二段の目次を組み合わせる。 */
export default function BookplateToolsContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="bookplate-tools-context" />;
}
