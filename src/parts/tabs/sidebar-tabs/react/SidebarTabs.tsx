'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 左側の選択位置と右側の内容の起点を合わせる。 */
export default function SidebarTabs({orientation='vertical',className='',...props}:TabsProps){return <TabsView {...props} data-edition="sidebar" orientation={orientation} className={`sop-sidebar-tabs ${className}`}/>;}
