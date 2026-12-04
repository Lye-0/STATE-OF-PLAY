'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ChapterSpineNavigationProps };
/** 現在地を基準に実行先の基準高が組み替わる、薄い活字の経路。 */
export default function ChapterSpineNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="chapter-spine-navigation" layout={props.layout ?? 'header'} />;
}
