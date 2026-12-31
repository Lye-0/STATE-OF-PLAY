'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as SimpleSidebarProps };
/** 細幅の道具棚。アイコンと一行の行き先だけを並べ、余分な説明を省く。 */
export default function SimpleSidebar(props:NavigationProps) {
 return <NavigationView {...props} skin="simple-sidebar" layout={props.layout ?? 'sidebar'} />;
}
