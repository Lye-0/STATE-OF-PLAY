'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 標本を綴じた背に沿って見出しの葉が伸びる。 */
export default function BinderWingTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="binder" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-binder-wing-tabs ${className}`}/>;}
