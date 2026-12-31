'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 朱糸の縫い目を表紙の縁まで回す。 */
export default function StitchedFolioTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="stitched" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-stitched-folio-tabs ${className}`}/>;}
