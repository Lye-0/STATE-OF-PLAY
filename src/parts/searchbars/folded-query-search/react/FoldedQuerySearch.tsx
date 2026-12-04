'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as FoldedQuerySearchProps };
/** 黒紫の一本の入力基準から短い候補行へ続き、薄い境界と実コードで情報を読む検索バー。 */
export default function FoldedQuerySearch(props:SearchProps) {
 return <SearchView {...props} skin="folded-query-search" />;
}
