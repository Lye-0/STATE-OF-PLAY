'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as FolioColumnNavigationProps };
/** 現在の行先語と補足を同じ基準で読み、実子階層が組版の奥へ続く。 */
export default function FolioColumnNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="folio-column-navigation" layout={props.layout ?? 'header'} />;
}
