'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RibbonHeaderProps };
/** 折り重なる帯で行き先を順に結ぶ。行き先に触れると次の折り目まで光が広がる。 */
export default function RibbonHeader(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ribbon-header" layout={props.layout ?? 'header'} />;
}
