'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as OrbitQueryProps };
/** 観測点の選択位置に合わせて、小さな方位盤の針が次の目盛りへ滑る。 */
export default function OrbitQuery(props:SearchProps) {
 return <SearchView {...props} skin="orbit-query" />;
}
