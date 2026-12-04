'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as VerticalRegisterNavigationProps };
/** 実行先の番号と名称を別の活字の層に組み、現在番号を読取りの保持点にする。 */
export default function VerticalRegisterNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="vertical-register-navigation" layout={props.layout ?? 'header'} />;
}
