'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as RibbonTopNavigationProps };
/** 旗のように切れ込んだ帯で現在地を示す。行き先の下に伸びる線と帯の端が同じ側を向く。 */
export default function RibbonTopNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="ribbon-top-navigation" layout={props.layout ?? 'header'} />;
}
