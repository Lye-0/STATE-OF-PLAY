'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as OpenShelfSearchProps };
/** 薄い紫の登録紙へ実候補をまとめ、下の検索対象帯とコード欄を同じ一覧の終端へ揃える検索バー。 */
export default function OpenShelfSearch(props:SearchProps) {
 return <SearchView {...props} skin="open-shelf-search" />;
}
