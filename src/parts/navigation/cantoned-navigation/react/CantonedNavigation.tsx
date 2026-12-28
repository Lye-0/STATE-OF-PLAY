'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CantonedNavigationProps };
/** 角を回り込む二本の罫が現在地を囲む。隣の経路を指すと角が先に開く。 */
export default function CantonedNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="cantoned-navigation" layout={props.layout ?? 'header'} />;
}
