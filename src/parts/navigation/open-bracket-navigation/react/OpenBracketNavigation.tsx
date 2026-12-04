'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as OpenBracketNavigationProps };
/** 現在の実行先が一つの開口に収まり、未選択の候補は外側の活字に残る。 */
export default function OpenBracketNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="open-bracket-navigation" layout={props.layout ?? 'header'} />;
}
