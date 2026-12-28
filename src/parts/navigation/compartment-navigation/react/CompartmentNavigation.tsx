'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CompartmentNavigationProps };
/** 選んだ経路へライム色の小窓が滑り、アイコンの背面が開く。行先は同じ位置で読み続けられる。 */
export default function CompartmentNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="compartment-navigation" layout={props.layout ?? 'header'} />;
}
