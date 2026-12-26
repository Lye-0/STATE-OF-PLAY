'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 山並みの稜線が選択位置で立ち上がる。 */
export default function SawtoothIndexTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="sawtooth" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-sawtooth-index-tabs ${className}`}/>;}
