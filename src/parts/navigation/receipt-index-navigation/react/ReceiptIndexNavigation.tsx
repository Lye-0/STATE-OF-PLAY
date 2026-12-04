'use client';
import React from 'react';
import {NavigationView,type NavigationProps} from '../../../../shared/workbench/navigation-view';
import '../styles.css';
export type { NavigationProps as ReceiptIndexNavigationProps };
/** 実行先の番号と活字が異なる基準へ並び、現在地との距離で経路が組み替わる。 */
export default function ReceiptIndexNavigation(props:NavigationProps) {
 return <NavigationView {...props} currentPresentation={props.currentPresentation ?? 'footer'} skin="receipt-index-navigation" layout={props.layout ?? 'header'} />;
}
