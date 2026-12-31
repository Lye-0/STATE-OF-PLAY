'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 極細の目盛りを拡大率に合わせる。 */
export default function UnderlineSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="underline" className={`sop-underline-segments ${className}`}/>;}
