'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** アーチの橋脚が次の地点を跨ぐ。 */
export default function RaisedBridgeSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="raised" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-raised-bridge-segments ${className}`}/>;}
