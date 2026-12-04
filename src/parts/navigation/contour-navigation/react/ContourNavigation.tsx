'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ContourNavigationProps };
/** 現在地を基準に実行先の段差がなめらかに移る、短い曲面の経路。 */
export default function ContourNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="contour-navigation" layout={props.layout ?? 'sidebar'} />;
}
