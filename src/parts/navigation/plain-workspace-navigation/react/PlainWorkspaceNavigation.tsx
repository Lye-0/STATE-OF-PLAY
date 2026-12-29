'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as PlainWorkspaceNavigationProps };
/** 文書タブのように作業先を並べ、現在のタブだけを下の作業面と一続きにする。 */
export default function PlainWorkspaceNavigation(props:NavigationProps) {
 return <NavigationView {...props} skin="plain-workspace-navigation" layout={props.layout ?? 'header'} />;
}
