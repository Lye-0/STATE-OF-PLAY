'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 紙飛行機の翼が移動先に届く。 */
export default function WingtipTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="wingtip" className={`sop-wingtip-tabs ${className}`}/>;}
