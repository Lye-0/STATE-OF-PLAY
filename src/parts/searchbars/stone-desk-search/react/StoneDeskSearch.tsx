'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as StoneDeskSearchProps };
/** 淡い青の検索面と三つの対象トラックを揃え、候補を同じ照合列へ受け取る検索バー。 */
export default function StoneDeskSearch(props:SearchProps) {
 return <SearchView {...props} skin="stone-desk-search" />;
}
