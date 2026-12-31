'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 日付印のように見出し番号を囲む。 */
export default function NotebookRegisterTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="notebook" className={`sop-notebook-register-tabs ${className}`}/>;}
