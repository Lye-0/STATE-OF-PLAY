'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ShortcutRailContextProps };
/** ショートカットを左のキー列に固定する。実行する前にキーと操作名を一組で覚えられる。 */
export default function ShortcutRailContext(props:ContextProps) {
 return <ContextView {...props} skin="shortcut-rail-context" />;
}
