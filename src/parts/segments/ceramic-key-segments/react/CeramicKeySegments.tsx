'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 磁器の凹みが選択した温度に沈む。 */
export default function CeramicKeySegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="ceramic" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-ceramic-key-segments ${className}`}/>;}
