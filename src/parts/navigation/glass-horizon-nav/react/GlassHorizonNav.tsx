'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as GlassHorizonNavProps };
/** 実行先の前後関係を薄い水平面の高低へ映し、現在地が読取りの基準になる。 */
export default function GlassHorizonNav(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="glass-horizon-nav" layout={props.layout ?? 'header'} />;
}
