'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 操作レバーと目盛りが同じ位置まで移動する。 */
export default function LeverStopSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="lever" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-lever-stop-segments ${className}`}/>;}
