'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CornerFlagNavigationProps };
/** 不均等な位置の実行先が現在地との関係で寄り、押すと読み面が正面へ落ち着く。 */
export default function CornerFlagNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="corner-flag-navigation" layout={props.layout ?? 'header'} />;
}
