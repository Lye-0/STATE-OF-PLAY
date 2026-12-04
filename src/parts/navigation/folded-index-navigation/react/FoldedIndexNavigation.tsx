'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as FoldedIndexNavigationProps };
/** 現在の実行先が左の読取り窓を占め、他の候補が右の索引へ位置を譲る。 */
export default function FoldedIndexNavigation(props:NavigationProps) {
 return <NavigationView {...props} groupPresentation={props.groupPresentation??'popover'} currentPresentation={props.currentPresentation ?? 'footer'} skin="folded-index-navigation" layout={props.layout ?? 'header'} />;
}
