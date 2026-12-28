'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as MosaicNavigationProps };
/** 向かい合わせの曲線で四つのタイルを組み、選んだ区画に色を流し込む。 */
export default function MosaicNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="mosaic-navigation" layout={props.layout ?? 'header'} />;
}
