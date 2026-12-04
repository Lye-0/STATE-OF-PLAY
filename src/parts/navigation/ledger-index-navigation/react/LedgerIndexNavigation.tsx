'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as LedgerIndexNavigationProps };
/** 実行先を二つの短い索引へ組み、現在地と実子の接点を同じ読み面に置く。 */
export default function LedgerIndexNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ledger-index-navigation" layout={props.layout ?? 'header'} />;
}
