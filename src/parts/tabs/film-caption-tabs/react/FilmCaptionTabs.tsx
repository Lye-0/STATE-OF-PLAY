'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** フィルムの送り穴と字幕の枠を連動させる。 */
export default function FilmCaptionTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="film" panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-film-caption-tabs ${className}`}/>;}
