'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as MosaicNavigationProps };
/** 大小のタイルを一つのモザイクに組む。左に主経路を据え、右の短い経路が縦に並ぶ。 */
export default function MosaicNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="mosaic-navigation" layout={props.layout ?? 'header'} />;
}
