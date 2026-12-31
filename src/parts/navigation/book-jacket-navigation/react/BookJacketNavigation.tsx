'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as BookJacketNavigationProps };
/** 一枚のブックジャケットを開くように、左の題字と右の章名を並べる。選んだ章の下に朱の線を引く。 */
export default function BookJacketNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="book-jacket-navigation" layout={props.layout ?? 'header'} />;
}
