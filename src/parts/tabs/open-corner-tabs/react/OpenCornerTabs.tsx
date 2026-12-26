'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 対角の見当印で選択領域を示す。 */
export default function OpenCornerTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="open" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-open-corner-tabs ${className}`}/>;}
