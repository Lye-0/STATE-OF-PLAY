'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CompartmentNavigationProps };
/** 実現在地が右の比較窓を受け持ち、他の行先が左の短い索引に残る。 */
export default function CompartmentNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="compartment-navigation" layout={props.layout ?? 'header'} />;
}
