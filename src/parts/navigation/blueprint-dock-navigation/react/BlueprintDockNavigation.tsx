'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as BlueprintDockNavigationProps };
/** 曲面の光が隣のキーに滑る。立体感を保ち、文字は平面で読む。 */
export default function BlueprintDockNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="blueprint-dock-navigation" layout={props.layout ?? 'header'} />;
}
