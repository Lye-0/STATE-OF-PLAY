'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as LgcNavigationMistProps };
/** ガラスの下端に現在地を残し、二列の行き先を指で選べる広さに分ける。 */
export default function LgcNavigationMist(props:NavigationProps) {
 return <NavigationView {...props} skin="lgc-navigation-mist" className={`lgc-root ${props.className??''}`} layout={props.layout ?? 'header'} />;
}
