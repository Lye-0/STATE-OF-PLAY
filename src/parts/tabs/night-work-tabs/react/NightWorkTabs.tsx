'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 夜間の監視画面で選択とフォーカスを区別する。 */
export default function NightWorkTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="night" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-night-work-tabs ${className}`}/>;}
