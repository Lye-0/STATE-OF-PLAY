'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as LetterheadNavigationProps };
/** 現在の実行先が補足を開き、他の候補は短いインライン索引に残る。 */
export default function LetterheadNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="letterhead-navigation" layout={props.layout ?? 'header'} />;
}
