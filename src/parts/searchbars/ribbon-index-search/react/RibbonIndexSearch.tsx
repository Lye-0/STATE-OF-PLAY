'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as RibbonIndexSearchProps };
/** 暗い赤銅の入力縁と実コードの刻印欄を揃え、値を読む面を温かな金属の同じ基準へ置く検索バー。 */
export default function RibbonIndexSearch(props:SearchProps) {
 return <SearchView {...props} skin="ribbon-index-search" />;
}
