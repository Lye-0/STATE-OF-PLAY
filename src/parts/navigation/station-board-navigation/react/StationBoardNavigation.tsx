'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as StationBoardNavigationProps };
/** 駅の案内板を短い四行にまとめる。番線の数字と現在地を黄緑で結ぶ。 */
export default function StationBoardNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="station-board-navigation" layout={props.layout ?? 'header'} />;
}
