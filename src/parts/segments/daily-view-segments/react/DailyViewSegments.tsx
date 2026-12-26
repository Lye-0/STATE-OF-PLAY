'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 日付の単位をカレンダーの上罫で指す。 */
export default function DailyViewSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="daily" className={`sop-daily-view-segments ${className}`}/>;}
