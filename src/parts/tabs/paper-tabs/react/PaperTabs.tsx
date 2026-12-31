'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 穏やかな紙面と小さな章番号を揃える。 */
export default function PaperTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="paper" className={`sop-paper-tabs ${className}`}/>;}
