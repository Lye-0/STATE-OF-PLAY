'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 行先板の上半分だけを反転して着地させる。 */
export default function SplitFlapSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="split" className={`sop-split-flap-segments ${className}`}/>;}
