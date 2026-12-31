'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 針目が選択された糸の周囲を走る。 */
export default function StitchedChannelSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="stitched" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-stitched-channel-segments ${className}`}/>;}
