'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as FoldedIndexNavigationProps };
/** 見開きの索引。背に沿った折り目が選択先へ移り、見出しが青く染まる。 */
export default function FoldedIndexNavigation(props:NavigationProps) {
 return <NavigationView {...props} groupPresentation={props.groupPresentation??'popover'} currentPresentation={props.currentPresentation ?? 'footer'} skin="folded-index-navigation" layout={props.layout ?? 'header'} />;
}
