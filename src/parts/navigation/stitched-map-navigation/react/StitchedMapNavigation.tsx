'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as StitchedMapNavigationProps };
/** 大小の実セクションを軽い経路図へ組み、実親子の展開が枝の読み面を作る。 */
export default function StitchedMapNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="stitched-map-navigation" layout={props.layout ?? 'header'} />;
}
