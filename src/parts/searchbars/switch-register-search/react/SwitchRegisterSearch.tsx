'use client';
import React from 'react';
import {SearchView,type SearchProps} from '../../../../shared/workbench/search-view';
import '../styles.css';
export type { SearchProps as SwitchRegisterSearchProps };
/** コマンドに対応するキーを立体的に並べ、選択に合わせて該当するキーが沈む。 */
export default function SwitchRegisterSearch(props:SearchProps) {
 return <SearchView {...props} skin="switch-register-search" />;
}
