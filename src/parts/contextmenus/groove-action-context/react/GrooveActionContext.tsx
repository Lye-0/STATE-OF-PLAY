'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as GrooveActionContextProps };
/** 実際のショートカットを大きく読む二列のキーマトリクス。 */
export default function GrooveActionContext(props:ContextProps) {
 return <ContextView {...props} skin="groove-action-context" />;
}
