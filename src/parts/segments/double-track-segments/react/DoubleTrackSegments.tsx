'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 上下のレールが同じ読み位置に揃う。 */
export default function DoubleTrackSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="double" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-double-track-segments ${className}`}/>;}
