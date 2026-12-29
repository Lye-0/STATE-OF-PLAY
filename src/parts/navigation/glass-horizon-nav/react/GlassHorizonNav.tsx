'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as GlassHorizonNavProps };
/** 水平線の上に現在地が浮かぶ。光の水平線は押した先の幅だけ明るくなる。 */
export default function GlassHorizonNav(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="glass-horizon-nav" layout={props.layout ?? 'header'} />;
}
