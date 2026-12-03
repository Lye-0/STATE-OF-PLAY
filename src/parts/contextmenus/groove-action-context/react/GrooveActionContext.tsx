'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as GrooveActionContextProps };
/** 実ショートカットをキー面に刻む小さなマトリクス。現在の選択がキーと溝の沈みを一緒に切り替える。 */
export default function GrooveActionContext(props:ContextProps) {
 return <ContextView {...props} skin="groove-action-context" />;
}
