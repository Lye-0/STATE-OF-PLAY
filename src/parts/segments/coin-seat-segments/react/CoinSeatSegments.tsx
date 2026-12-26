'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 選択位置に硬貨が転がり縁の刻みが回る。 */
export default function CoinSeatSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="coin" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-coin-seat-segments ${className}`}/>;}
