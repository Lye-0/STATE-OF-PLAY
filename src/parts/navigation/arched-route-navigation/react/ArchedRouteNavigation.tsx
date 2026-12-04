'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ArchedRouteNavigationProps };
/** 現在の実リンク自身がアーチの開口になり、候補と子階層を受け止める。 */
export default function ArchedRouteNavigation(props:NavigationProps) {
 return <NavigationView {...props} skin="arched-route-navigation" layout={props.layout ?? 'header'} />;
}
