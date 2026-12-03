'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailBraceContextProps };
/** 実行群と実状態の切替群を隣り合う成形溝へ分け、実状態の保持面を縦の二つのキーとして照合するメニュー。長文は完全な横列へ戻す。 */
export default function RailBraceContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-brace-context" />;
}
