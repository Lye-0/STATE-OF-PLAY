'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ChapterSpineNavigationProps };
/** 章名と番号を黒い背表紙にまとめる。行き先はその下で左右二列に開き、現在の章の端だけが明るくなる。 */
export default function ChapterSpineNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="chapter-spine-navigation" layout={props.layout ?? 'header'} />;
}
