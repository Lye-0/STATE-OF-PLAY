'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as FoldedIndexNavigationProps };
/** 折り目を背に上下へ開いた目次。片側に番号を残し、項目名を中央の折り目に寄せる。 */
export default function FoldedIndexNavigation(props:NavigationProps) {
 return <NavigationView {...props} groupPresentation={props.groupPresentation??'popover'} currentPresentation={props.currentPresentation ?? 'footer'} skin="folded-index-navigation" layout={props.layout ?? 'header'} />;
}
