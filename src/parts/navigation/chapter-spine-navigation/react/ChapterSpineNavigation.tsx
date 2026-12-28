'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ChapterSpineNavigationProps };
/** 左に現在の章、右に次の候補。背表紙の色と移動する細い罫線を対応させる。 */
export default function ChapterSpineNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="chapter-spine-navigation" layout={props.layout ?? 'header'} />;
}
