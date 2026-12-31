'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 進行方向に細い信号線が伸びる。 */
export default function RailSwitchSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="rail" className={`sop-rail-switch-segments ${className}`}/>;}
