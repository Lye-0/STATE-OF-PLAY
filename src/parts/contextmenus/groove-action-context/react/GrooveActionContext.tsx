'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as GrooveActionContextProps };
/** 溝に収まるキーの列。操作名と実際のショートカットを一緒に読む。 */
export default function GrooveActionContext(props:ContextProps) {
 return <ContextView {...props} skin="groove-action-context" />;
}
