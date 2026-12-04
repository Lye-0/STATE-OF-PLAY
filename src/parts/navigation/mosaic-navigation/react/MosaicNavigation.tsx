'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as MosaicNavigationProps };
/** 現在の実行先が面積を受け取り、周辺の候補が位置を譲る非均等モザイク。 */
export default function MosaicNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="mosaic-navigation" layout={props.layout ?? 'header'} />;
}
