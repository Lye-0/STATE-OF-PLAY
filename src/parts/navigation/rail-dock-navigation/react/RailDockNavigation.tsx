'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RailDockNavigationProps };
/** 接続された線上を紫の光が走る。アイコンと説明文を同じ行で読み取れる。 */
export default function RailDockNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="rail-dock-navigation" layout={props.layout ?? 'header'} />;
}
