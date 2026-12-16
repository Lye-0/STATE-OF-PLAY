'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as AngledIndexSearchProps };
/** 展覧会を斜めのインデックスで絞り、現在の展示番号が余白から浮かぶ。 */
export default function AngledIndexSearch(props:SearchProps) {
 return <SearchView {...props} skin="angled-index-search" />;
}
