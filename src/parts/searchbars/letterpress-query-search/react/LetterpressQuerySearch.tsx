'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as LetterpressQuerySearchProps };
/** 白い索引へ見出しと候補を二列に組み、検索語と資料の見比べを軽い活字の階層で支える検索バー。 */
export default function LetterpressQuerySearch(props:SearchProps) {
 return <SearchView {...props} skin="letterpress-query-search" />;
}
