'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 折り目からページの角が現れる。 */
export default function FoldedIndexTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="folded" className={`sop-folded-index-tabs ${className}`}/>;}
