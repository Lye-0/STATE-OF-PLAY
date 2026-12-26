'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 表示形式を記号と文字で併記する。 */
export default function CompactSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="compact" className={`sop-compact-segments ${className}`}/>;}
