'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ReceiptFileContextProps };
/** 明細だけを残した短いレシート。伝票番号とバーコードを上に置き、選んだ行の下に印字位置を示す。 */
export default function ReceiptFileContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="receipt-file-context" />;
}
