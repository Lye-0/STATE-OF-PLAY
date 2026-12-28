'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ContourNavigationProps };
/** 軌道上の小さな円が選択した行を捉え、輪郭が経路の幅に伸びる。 */
export default function ContourNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="contour-navigation" layout={props.layout ?? 'sidebar'} />;
}
