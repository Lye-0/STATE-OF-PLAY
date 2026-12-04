'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RailDockNavigationProps };
/** 実行先が一つの薄い媒体へ接続し、現在地と子の開きで接続面が変わる。 */
export default function RailDockNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="rail-dock-navigation" layout={props.layout ?? 'header'} />;
}
