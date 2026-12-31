'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 活字の打刻を太い二重罫に合わせる。 */
export default function EmbossedArchiveTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="embossed" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-embossed-archive-tabs ${className}`}/>;}
