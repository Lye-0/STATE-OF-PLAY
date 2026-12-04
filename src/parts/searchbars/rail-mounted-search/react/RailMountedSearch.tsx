'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as RailMountedSearchProps };
/** 小さい実候補番号と資料のコードを並べ、琥珀の検索口から記録の順序を追える検索バー。 */
export default function RailMountedSearch(props:SearchProps) {
 return <SearchView {...props} skin="rail-mounted-search" />;
}
