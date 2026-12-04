'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as BookJacketNavigationProps };
/** 現在の実行先が組版を組み替え、実子の名称まで同じ活字の場へ受け渡す。 */
export default function BookJacketNavigation(props:NavigationProps) {
 return <NavigationView groupPresentation="popover" {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="book-jacket-navigation" layout={props.layout ?? 'header'} />;
}
