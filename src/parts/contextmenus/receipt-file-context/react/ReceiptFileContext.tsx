'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ReceiptFileContextProps };
/** 実操作の印字面を選択位置へ送り出す。実行した内容だけが対象の下へ残る、小さな紙送りのメニュー。 */
export default function ReceiptFileContext(props:ContextProps) {
 return <ContextView {...props} skin="receipt-file-context" />;
}
