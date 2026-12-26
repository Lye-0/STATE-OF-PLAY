'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 伸縮する括弧でモードを囲う。 */
export default function BracketSeatSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="bracket" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-bracket-seat-segments ${className}`}/>;}
