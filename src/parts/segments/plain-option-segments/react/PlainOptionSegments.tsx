'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 一行の薄い罫で並び順を示す。 */
export default function PlainOptionSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="plain" className={`sop-plain-option-segments ${className}`}/>;}
