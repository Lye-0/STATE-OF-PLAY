'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 原稿の版面に細い罫線で接続する。 */
export default function PlainDocumentTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="plain" className={`sop-plain-document-tabs ${className}`}/>;}
