'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** 栞の切れ込みが読みたいページに滑り込む。 */
export default function FloatingBookmarkTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="floating" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-floating-bookmark-tabs ${className}`}/>;}
