'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as FolioColumnNavigationProps };
/** 新聞の段組みを四列の目次に。選択した見出しを欄外に大きく再掲し、同じ段に細い二重罫を残す。 */
export default function FolioColumnNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="folio-column-navigation" layout={props.layout ?? 'header'} />;
}
