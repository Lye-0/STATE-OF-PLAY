'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CompartmentNavigationProps };
/** 小さなライム色の窓が横一列の行先を滑る。名前は同じ場所に留まる。 */
export default function CompartmentNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="compartment-navigation" layout={props.layout ?? 'header'} />;
}
