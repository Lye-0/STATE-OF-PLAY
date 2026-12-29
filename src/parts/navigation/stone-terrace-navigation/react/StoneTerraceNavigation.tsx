'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as StoneTerraceNavigationProps };
/** 行き先を階段状の四つの石に刻む。選んだ石の底だけに光の層が現れる。 */
export default function StoneTerraceNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="stone-terrace-navigation" layout={props.layout ?? 'header'} />;
}
