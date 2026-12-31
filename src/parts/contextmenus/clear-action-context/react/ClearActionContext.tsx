'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ClearActionContextProps };
/** よく使う二つの操作を上段にまとめ、設定のチェックを右端で読み揃える。 */
export default function ClearActionContext(props:ContextProps) {
 return <ContextView {...props} skin="clear-action-context" />;
}
