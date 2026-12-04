'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as PortalHeaderProps };
/** 小さい入口から非対称の行先面が開き、実セクションと子階層へ移る。 */
export default function PortalHeader(props:NavigationProps) {
 return <NavigationView {...props} skin="portal-header" layout={props.layout ?? 'mobile'} />;
}
