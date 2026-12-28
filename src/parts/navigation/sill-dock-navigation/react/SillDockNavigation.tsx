'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SillDockNavigationProps };
/** 窪みの中を一枚のキーが横断し、選択したアイコンが少し浮く。 */
export default function SillDockNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="sill-dock-navigation" layout={props.layout ?? 'header'} />;
}
