'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SwitchplateNavigationProps };
/** 小さな接点と行先を横一列にまとめる。選んだ接点だけが点灯する。 */
export default function SwitchplateNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="switchplate-navigation" layout={props.layout ?? 'header'} />;
}
