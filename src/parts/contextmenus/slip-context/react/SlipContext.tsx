'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipContextProps };
/** 伝票の左端を青いインデックスにする。選択した行の色だけが用紙に広がる。 */
export default function SlipContext(props:ContextProps) {
 return <ContextView {...props} skin="slip-context" />;
}
