'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as BlueprintDockNavigationProps };
/** 現在地を短い軌道の正面に保ち、周辺の実行先が緩やかに高低を譲る。 */
export default function BlueprintDockNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="blueprint-dock-navigation" layout={props.layout ?? 'header'} />;
}
