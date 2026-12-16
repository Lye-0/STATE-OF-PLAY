'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as FilterShelfSearchProps };
/** 検索語に応じて各棚の件数が変わり、開く前に素材の内訳がわかる。 */
export default function FilterShelfSearch(props:SearchProps) {
 return <SearchView {...props} skin="filter-shelf-search" />;
}
