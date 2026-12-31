'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 糸が選択した見出しを通り抜ける。 */
export default function ThreadedTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="threaded" className={`sop-threaded-tabs ${className}`}/>;}
