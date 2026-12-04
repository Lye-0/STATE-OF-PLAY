'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SplitGateNavProps };
/** 左右で高さをずらした行先の開口から、実子階層を同じ読み面へ展開する。 */
export default function SplitGateNav(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="split-gate-nav" layout={props.layout ?? 'mobile'} />;
}
