'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as FinderLipSearchProps };
/** フォルダの見出しを入口に、ファイルの角がめくれて選択位置を知らせる。 */
export default function FinderLipSearch(props:SearchProps) {
 return <SearchView {...props} skin="finder-lip-search" />;
}
