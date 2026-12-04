'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ScoredRouteNavigationProps };
/** 不均等な実行先の断片が静かに漂い、現在地を受け止めると小さい面が落ち着く。 */
export default function ScoredRouteNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="scored-route-navigation" layout={props.layout ?? 'header'} />;
}
