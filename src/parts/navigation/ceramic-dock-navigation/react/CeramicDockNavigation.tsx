'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CeramicDockNavigationProps };
/** 陶器の楕円のくぼみに行き先を一つずつ収める。選択すると釉薬の内側に光がたまる。 */
export default function CeramicDockNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ceramic-dock-navigation" layout={props.layout ?? 'header'} />;
}
