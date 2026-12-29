'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as LightSidebarProps };
/** チームの現在地を上部に掲げ、右揃えの小さな件数と説明を縦に追えるサイドバー。 */
export default function LightSidebar(props:NavigationProps) {
 return <NavigationView {...props} skin="light-sidebar" layout={props.layout ?? 'sidebar'} />;
}
