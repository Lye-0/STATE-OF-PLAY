'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 集計画面の現在位置を太い下線で示す。 */
export default function EssentialTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="essential" className={`sop-essential-tabs ${className}`}/>;}
