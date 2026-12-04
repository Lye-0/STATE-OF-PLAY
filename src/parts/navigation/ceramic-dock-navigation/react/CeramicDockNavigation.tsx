'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CeramicDockNavigationProps };
/** 薄い実セクション片が柔らかな接合を作り、現在片が子の読み面を受け止める。 */
export default function CeramicDockNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ceramic-dock-navigation" layout={props.layout ?? 'header'} />;
}
