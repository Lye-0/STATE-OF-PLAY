'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as FolioColumnNavigationProps };
/** 左の扉と右の目次に分けた横長の見開き。章の番号と見出しに沿って選択線が移る。 */
export default function FolioColumnNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="folio-column-navigation" layout={props.layout ?? 'header'} />;
}
