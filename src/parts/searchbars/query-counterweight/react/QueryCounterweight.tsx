'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as QueryCounterweightProps };
/** 価格を右端に揃え、残った候補の割合を天秤の小さな分銅で示す。 */
export default function QueryCounterweight(props:SearchProps) {
 return <SearchView {...props} skin="query-counterweight" />;
}
