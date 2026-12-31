'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 区切りの角でメディア種別を留める。 */
export default function SlateDividerSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="slate" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-slate-divider-segments ${className}`}/>;}
