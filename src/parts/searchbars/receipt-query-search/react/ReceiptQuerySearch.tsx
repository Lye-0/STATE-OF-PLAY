'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as ReceiptQuerySearchProps };
/** 実際の分類コードを折り目の側面へ置き、候補本文を連続する薄紫の紙面で読む検索バー。 */
export default function ReceiptQuerySearch(props:SearchProps) {
 return <SearchView {...props} skin="receipt-query-search" />;
}
