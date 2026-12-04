'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ArcDockProps };
/** 現在地へ寄る弧の高低を、実行先の並びと追従する選択面でつなぐ。 */
export default function ArcDock(props:NavigationProps) {
 return <NavigationView {...props} skin="arc-dock" layout={props.layout ?? 'dock'} />;
}
