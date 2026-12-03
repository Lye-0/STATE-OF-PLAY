'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as FolioTabSearchProps };
/** 見出しと検索値を一つの照合行へ置き、実コードの欄外から本文へ同じ列を通す検索バー。 */
export default function FolioTabSearch(props:SearchProps) {
 return <SearchView {...props} skin="folio-tab-search" />;
}
