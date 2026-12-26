'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 小型のディスクを見出しの左に点灯する。 */
export default function CompactTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="compact" className={`sop-compact-tabs ${className}`}/>;}
