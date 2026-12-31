'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CompactToolNavigationProps };
/** 一枚のツール板に四つのアイコンを立てる。各アイコンの下に操作名を揃える。 */
export default function CompactToolNavigation(props:NavigationProps) {
 return <NavigationView {...props} skin="compact-tool-navigation" layout={props.layout ?? 'header'} />;
}
