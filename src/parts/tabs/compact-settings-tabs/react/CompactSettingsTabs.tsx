'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 小さな同期ランプで選択中の設定を示す。 */
export default function CompactSettingsTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="compact" className={`sop-compact-settings-tabs ${className}`}/>;}
