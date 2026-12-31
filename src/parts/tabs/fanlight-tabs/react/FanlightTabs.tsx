'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 半円窓の光を選択位置から立ち上げる。 */
export default function FanlightTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="fanlight" className={`sop-fanlight-tabs ${className}`}/>;}
