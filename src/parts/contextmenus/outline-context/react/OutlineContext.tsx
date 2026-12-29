'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as OutlineContextProps };
/** 施設の修繕依頼。優先度と連絡を横に並べ、次の担当者へ渡す操作を独立した行にする。 */
export default function OutlineContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="outline-context" />;
}
