'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 回路の光点が配線をつなぐ。 */
export default function CircuitRailSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="circuit" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-circuit-rail-segments ${className}`}/>;}
