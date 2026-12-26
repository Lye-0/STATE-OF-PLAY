'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 本文下のスロットから月影が移る。 */
export default function NegativeSlotTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="negative" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-negative-slot-tabs ${className}`}/>;}
