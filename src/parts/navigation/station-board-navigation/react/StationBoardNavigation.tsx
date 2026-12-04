'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as StationBoardNavigationProps };
/** 実行先の保持点と、実親子リンクの分岐が一つの短い流路を作る。 */
export default function StationBoardNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="station-board-navigation" layout={props.layout ?? 'header'} />;
}
