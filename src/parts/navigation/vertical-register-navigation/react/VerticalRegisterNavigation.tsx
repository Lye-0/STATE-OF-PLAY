'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as VerticalRegisterNavigationProps };
/** 縦書きの背にブランドを通し、通し番号と行き先を一行ずつ揃える。現在の番号に黒い活字の印を置く。 */
export default function VerticalRegisterNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="vertical-register-navigation" layout={props.layout ?? 'header'} />;
}
