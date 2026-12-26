'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 駅を結ぶ線上に停車位置を示す。 */
export default function OffsetRailTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="offset" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-offset-rail-tabs ${className}`}/>;}
