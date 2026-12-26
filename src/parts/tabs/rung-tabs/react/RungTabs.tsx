'use client';
import React from 'react';
import {TabsView,type TabsProps} from '../../../../shared/tabs-view';
import '../styles.css';
export type {TabsProps,TabItem} from '../../../../shared/tabs-view';
/** フロアを上下する表示器のように現在階を示す。 */
export default function RungTabs({className='',...props}:TabsProps){return <TabsView {...props} data-edition="rung" orientation={props.orientation??'vertical'} panelArt={<span className="sop-tab-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-rung-tabs ${className}`}/>;}
