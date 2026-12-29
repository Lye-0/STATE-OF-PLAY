'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SwitchplateNavigationProps };
/** 横一列の接点を一本の配線で結ぶ。押した接点の周囲にリングが広がり、次の接点へ通電する。 */
export default function SwitchplateNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="switchplate-navigation" layout={props.layout ?? 'header'} />;
}
