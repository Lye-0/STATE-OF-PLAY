'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CeramicDockNavigationProps };
/** 柔らかくかみ合う陶器の四片。選んだ面だけが深い青緑に変わる。 */
export default function CeramicDockNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ceramic-dock-navigation" layout={props.layout ?? 'header'} />;
}
