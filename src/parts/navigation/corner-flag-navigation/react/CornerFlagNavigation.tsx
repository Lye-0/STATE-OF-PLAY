'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CornerFlagNavigationProps };
/** 角を切った札の端から珊瑚色の旗が伸び、選んだ地点を示す。 */
export default function CornerFlagNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="corner-flag-navigation" layout={props.layout ?? 'header'} />;
}
