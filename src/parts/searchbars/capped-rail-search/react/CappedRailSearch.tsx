'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as CappedRailSearchProps };
/** 停車駅を一本の路線に並べ、選択中の駅だけを点灯する。 */
export default function CappedRailSearch(props:SearchProps) {
 return <SearchView {...props} skin="capped-rail-search" />;
}
