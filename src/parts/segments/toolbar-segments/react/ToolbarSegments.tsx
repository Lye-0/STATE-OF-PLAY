'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 道具の切り替えを短い印で示す。 */
export default function ToolbarSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="toolbar" className={`sop-toolbar-segments ${className}`}/>;}
