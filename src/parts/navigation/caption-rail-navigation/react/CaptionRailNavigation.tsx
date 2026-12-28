'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CaptionRailNavigationProps };
/** 朱色の下線が見出しを渡り、章番号と短い説明を上下に揃える横組みの目次。 */
export default function CaptionRailNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="caption-rail-navigation" layout={props.layout ?? 'header'} />;
}
