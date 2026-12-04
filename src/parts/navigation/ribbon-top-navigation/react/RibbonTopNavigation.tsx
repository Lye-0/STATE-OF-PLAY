'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RibbonTopNavigationProps };
/** 実現在地の位置が一本の連続帯の沈みを決め、隣の行先へ張りが伝わる。 */
export default function RibbonTopNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ribbon-top-navigation" layout={props.layout ?? 'header'} />;
}
