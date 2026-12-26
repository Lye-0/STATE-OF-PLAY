'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 銅の針が移動しレコードの溝が描き直される。 */
export default function CopperPinTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="copper" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-copper-pin-tabs ${className}`}/>;}
