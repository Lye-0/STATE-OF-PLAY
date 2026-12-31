'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as EssentialHeaderProps };
/** 左にワークスペース名をまとめ、右に二段の行き先を置く。現在地は名前の下で読める。 */
export default function EssentialHeader(props:NavigationProps) {
 return <NavigationView {...props} skin="essential-header" layout={props.layout ?? 'header'} />;
}
