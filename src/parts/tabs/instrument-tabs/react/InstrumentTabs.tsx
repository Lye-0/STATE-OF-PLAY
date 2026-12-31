'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 計器の細い指針が等間隔の刻みを横切る。 */
export default function InstrumentTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="instrument" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-instrument-tabs ${className}`}/>;}
