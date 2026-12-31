'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ProductDockProps };
/** 中央にブランドを据え、行き先のアイコンを円い台座に置く。選んだ台座だけが高く浮く。 */
export default function ProductDock(props:NavigationProps) {
 return <NavigationView {...props} skin="product-dock" layout={props.layout ?? 'dock'} />;
}
