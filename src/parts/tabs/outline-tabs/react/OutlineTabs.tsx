'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 枠線で現在の仕様を囲む。 */
export default function OutlineTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="outline" className={`sop-outline-tabs ${className}`}/>;}
