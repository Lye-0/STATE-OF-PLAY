'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as VerticalRegisterNavigationProps };
/** 縦の登録番号と行先を同じ高さに置く。現在地を左の黒い表題部に映す。 */
export default function VerticalRegisterNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="vertical-register-navigation" layout={props.layout ?? 'header'} />;
}
