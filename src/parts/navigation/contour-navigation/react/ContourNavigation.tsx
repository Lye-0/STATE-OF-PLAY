'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ContourNavigationProps };
/** 左側の軌道をたどる小さな輪。項目を階段状にずらし、左端のカーブで視線を導く。 */
export default function ContourNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="contour-navigation" layout={props.layout ?? 'sidebar'} />;
}
