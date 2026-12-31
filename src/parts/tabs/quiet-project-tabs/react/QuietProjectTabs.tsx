'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 項目と進捗グラフを同系色で揃える。 */
export default function QuietProjectTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="quiet" className={`sop-quiet-project-tabs ${className}`}/>;}
