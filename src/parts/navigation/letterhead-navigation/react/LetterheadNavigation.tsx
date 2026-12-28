'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as LetterheadNavigationProps };
/** 紙面の上に現在地を大きく示し、その下に控えめな横組みの見出しを綴じる。 */
export default function LetterheadNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="letterhead-navigation" layout={props.layout ?? 'header'} />;
}
