'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CantonedNavigationProps };
/** 実行先をL字の上下経路へ配し、現在地の角から子の読み面へ接続する。 */
export default function CantonedNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="cantoned-navigation" layout={props.layout ?? 'header'} />;
}
