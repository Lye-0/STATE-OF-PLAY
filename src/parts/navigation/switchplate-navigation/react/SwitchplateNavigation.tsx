'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SwitchplateNavigationProps };
/** 現在の実セクションが一つの接触面へ沈み、子リンクの開きへつながる。 */
export default function SwitchplateNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="switchplate-navigation" layout={props.layout ?? 'header'} />;
}
