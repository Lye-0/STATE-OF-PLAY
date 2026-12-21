'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as BookplateSearchProps };
/** 背表紙をひらくように候補を選ぶと、上端のしおりが選択位置に応じて伸びる。 */
export default function BookplateSearch(props:SearchProps) {
 return <SearchView {...props} skin="bookplate-search" />;
}
