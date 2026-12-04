'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CaptionRailNavigationProps };
/** 現在の行先語と補足を同じ基準で組み、実子へ続く読取りの入口にする。 */
export default function CaptionRailNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="caption-rail-navigation" layout={props.layout ?? 'header'} />;
}
