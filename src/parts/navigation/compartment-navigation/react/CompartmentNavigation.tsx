'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CompartmentNavigationProps };
/** 細い格子の中を蛍光色の小窓が移動する。現在の区画番号を左の小さな計器に映す。 */
export default function CompartmentNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="compartment-navigation" layout={props.layout ?? 'header'} />;
}
