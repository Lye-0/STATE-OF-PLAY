'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 象牙色の鍵盤に切り欠きと赤い印を合わせる。 */
export default function IvoryNotchSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="ivory" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-ivory-notch-segments ${className}`}/>;}
