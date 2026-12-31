'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as BlueprintDockNavigationProps };
/** 方眼の設計図に行き先を刻む。各座標に重ねた照準の角が、選ぶと一つの枠に閉じる。 */
export default function BlueprintDockNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="blueprint-dock-navigation" layout={props.layout ?? 'header'} />;
}
