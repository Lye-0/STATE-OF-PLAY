'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as BeamSearchProps };
/** 音源をたどると波形が応答し、絞り込むほど入力欄の光が短くなる。 */
export default function BeamSearch(props:SearchProps) {
 return <SearchView {...props} skin="beam-search" />;
}
