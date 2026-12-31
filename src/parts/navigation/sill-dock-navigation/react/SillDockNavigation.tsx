'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SillDockNavigationProps };
/** 凹んだ溝の中で一つのキーが浮き上がる。左に小さなシンボル、右に行き先を添える。 */
export default function SillDockNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="sill-dock-navigation" layout={props.layout ?? 'header'} />;
}
