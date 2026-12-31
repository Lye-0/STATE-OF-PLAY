'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as OpenBracketNavigationProps };
/** 現在の行先を明るい角括弧で挟む。次の語を指すと括弧が開く。 */
export default function OpenBracketNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="open-bracket-navigation" layout={props.layout ?? 'header'} />;
}
