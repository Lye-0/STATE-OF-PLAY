'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as PaperIndexNavProps };
/** 紙の索引に大きな題字と引き出し番号を付ける。選んだ行の番号だけが濃い活字に切り替わる。 */
export default function PaperIndexNav(props:NavigationProps) {
 return <NavigationView {...props} skin="paper-index-nav" layout={props.layout ?? 'sidebar'} />;
}
