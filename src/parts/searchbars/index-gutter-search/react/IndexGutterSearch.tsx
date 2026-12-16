'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as IndexGutterSearchProps };
/** 左の余白に誌名を縦に収め、横組みの見出しと号数をたどる。 */
export default function IndexGutterSearch(props:SearchProps) {
 return <SearchView {...props} skin="index-gutter-search" />;
}
