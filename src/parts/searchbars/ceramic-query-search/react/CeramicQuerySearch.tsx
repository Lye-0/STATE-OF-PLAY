'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as CeramicQuerySearchProps };
/** 濃い釉薬の候補タイルに実分類を刻み、白い文字面と青い側面を小さな二列の照合面へ組む検索バー。 */
export default function CeramicQuerySearch(props:SearchProps) {
 return <SearchView {...props} skin="ceramic-query-search" />;
}
