'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as CompactNavigationProps };
/** 小さなワークスペース用の文字ナビ。現在地の下に短い印を付け、横一列で素早く行き来できる。 */
export default function CompactNavigation(props:NavigationProps) {
 return <NavigationView {...props} skin="compact-navigation" layout={props.layout ?? 'header'} />;
}
