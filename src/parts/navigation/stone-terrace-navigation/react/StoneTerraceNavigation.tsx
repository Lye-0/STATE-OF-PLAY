'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as StoneTerraceNavigationProps };
/** 浅い段に削り出した四つの踏み面。選択した石に琥珀色の縁が残る。 */
export default function StoneTerraceNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="stone-terrace-navigation" layout={props.layout ?? 'header'} />;
}
