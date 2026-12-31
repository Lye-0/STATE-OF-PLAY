'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 文字サイズの現在値を細い枠で保つ。 */
export default function EssentialSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="essential" className={`sop-essential-segments ${className}`}/>;}
