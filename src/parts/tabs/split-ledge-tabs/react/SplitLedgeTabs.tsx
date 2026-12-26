'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 二段のテラスを重ねた位置で切り替える。 */
export default function SplitLedgeTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="split" className={`sop-split-ledge-tabs ${className}`}/>;}
