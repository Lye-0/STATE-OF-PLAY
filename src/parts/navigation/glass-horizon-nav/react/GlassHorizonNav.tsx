'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as GlassHorizonNavProps };
/** 水平線から空色の光が立ち上がり、移動先の下に収まる。 */
export default function GlassHorizonNav(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="glass-horizon-nav" layout={props.layout ?? 'header'} />;
}
