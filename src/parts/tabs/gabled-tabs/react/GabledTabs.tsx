'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 切妻の稜線に現在の家を浮かべる。 */
export default function GabledTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="gabled" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-gabled-tabs ${className}`}/>;}
