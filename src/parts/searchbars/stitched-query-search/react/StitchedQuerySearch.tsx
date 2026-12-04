'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as StitchedQuerySearchProps };
/** 実件数の丸い読取り窓と各資料の分類側面を組み、冷たい青の曲面で検索と候補をつなぐ検索バー。 */
export default function StitchedQuerySearch(props:SearchProps) {
 return <SearchView {...props} skin="stitched-query-search" />;
}
