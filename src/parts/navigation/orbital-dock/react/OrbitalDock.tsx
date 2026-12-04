'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as OrbitalDockProps };
/** 実行先が読める向きを保って周回し、現在地の軌道へ滑らかに位置を受け渡す。 */
export default function OrbitalDock(props:NavigationProps) {
 return <NavigationView {...props} skin="orbital-dock" layout={props.layout ?? 'dock'} />;
}
