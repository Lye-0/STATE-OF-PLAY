'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 倍率の選択を楕円の細い縁で囲む。 */
export default function OutlineSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="outline" className={`sop-outline-segments ${className}`}/>;}
