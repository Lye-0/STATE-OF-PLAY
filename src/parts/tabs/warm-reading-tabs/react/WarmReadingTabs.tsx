'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 明朝の章題と小さな読点で読む位置を示す。 */
export default function WarmReadingTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="warm" className={`sop-warm-reading-tabs ${className}`}/>;}
