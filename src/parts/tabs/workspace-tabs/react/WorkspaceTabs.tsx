'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** ワークスペースの選択を縦の短い帯で示す。 */
export default function WorkspaceTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="workspace" className={`sop-workspace-tabs ${className}`}/>;}
