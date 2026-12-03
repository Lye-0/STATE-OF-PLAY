'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as CardCatalogSearchProps };
/** 濃紺の照合表へ実際の候補コードと本文を並べ、短い検索口から同じ基準列で探す検索バー。 */
export default function CardCatalogSearch(props:SearchProps) {
 return <SearchView {...props} skin="card-catalog-search" />;
}
