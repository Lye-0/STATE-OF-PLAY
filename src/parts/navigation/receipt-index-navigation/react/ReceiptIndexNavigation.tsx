'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ReceiptIndexNavigationProps };
/** 縦に並ぶ番号に合わせて視線を下ろす。選択中の番号がレシートの切り取り線から反転して浮く。 */
export default function ReceiptIndexNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="receipt-index-navigation" layout={props.layout ?? 'header'} />;
}
