'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ArchedRouteNavigationProps };
/** 浅いアーチに行先を収める。移動先のアーチに色が満ち、番号は上端に残る。 */
export default function ArchedRouteNavigation(props:NavigationProps) {
 return <NavigationView {...props} skin="arched-route-navigation" layout={props.layout ?? 'header'} />;
}
