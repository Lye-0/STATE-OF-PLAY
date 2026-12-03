'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as ConsoleQuerySearchProps };
/** 白い琺瑯の入力面と橙の実行キーを小さく組み、実候補の識別側面を同じ曲げ縁で保持する検索バー。 */
export default function ConsoleQuerySearch(props:SearchProps) {
 return <SearchView {...props} skin="console-query-search" />;
}
