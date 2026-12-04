'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SillDockNavigationProps };
/** 実現在地を小さい手前の面へ受け、周辺候補の高低が自然に位置を譲る。 */
export default function SillDockNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="sill-dock-navigation" layout={props.layout ?? 'header'} />;
}
