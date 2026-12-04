'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RibbonHeaderProps };
/** 実行先を一本の連続帯に置き、現在地との距離で帯の基準高を変える。 */
export default function RibbonHeader(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ribbon-header" layout={props.layout ?? 'header'} />;
}
