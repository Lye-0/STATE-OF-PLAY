'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RibbonTopNavigationProps };
/** 見出しの下に張った細い帯。選んだ語へ向けて緑の線が伸び、移動時に短くしなる。 */
export default function RibbonTopNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ribbon-top-navigation" layout={props.layout ?? 'header'} />;
}
