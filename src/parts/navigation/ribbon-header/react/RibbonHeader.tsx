'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RibbonHeaderProps };
/** 行先を一枚のリボンに沿わせる。現在地の下だけ裏地の色がのぞく。 */
export default function RibbonHeader(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ribbon-header" layout={props.layout ?? 'header'} />;
}
