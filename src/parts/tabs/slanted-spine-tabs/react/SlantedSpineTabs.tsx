'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 背表紙の傾きを揃えて巻数を大きく読む。 */
export default function SlantedSpineTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="slanted" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-slanted-spine-tabs ${className}`}/>;}
