'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as StoneTerraceNavigationProps };
/** 現在地へ幅を譲る連続した行先面。狭幅でも同じ関係を縦の帯で保つ。 */
export default function StoneTerraceNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="stone-terrace-navigation" layout={props.layout ?? 'header'} />;
}
