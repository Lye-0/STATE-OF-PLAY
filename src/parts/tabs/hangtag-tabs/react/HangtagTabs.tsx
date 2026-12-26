'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 穴のある値札が選択時に水平に戻る。 */
export default function HangtagTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="hangtag" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-hangtag-tabs ${className}`}/>;}
