'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 見出し幅に合わせて短い線を運ぶ。 */
export default function UnderlineTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="underline" className={`sop-underline-tabs ${className}`}/>;}
