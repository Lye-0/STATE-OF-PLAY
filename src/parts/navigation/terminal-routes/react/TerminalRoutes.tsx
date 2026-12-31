'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as TerminalRoutesProps };
/** 端末のプロンプトが選択した経路に移る。実際の行先名が入力欄のように際立つ。 */
export default function TerminalRoutes(props:NavigationProps) {
 return <NavigationView {...props} skin="terminal-routes" layout={props.layout ?? 'sidebar'} />;
}
