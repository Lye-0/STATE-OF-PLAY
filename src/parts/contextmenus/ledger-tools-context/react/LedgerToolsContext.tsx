'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as LedgerToolsContextProps };
/** 帳簿の行番号を左の細い列に揃える。操作を移ると番号が黒い活字の印に変わる。 */
export default function LedgerToolsContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="ledger-tools-context" />;
}
