'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 連動スイッチのランプを下端で受け渡す。 */
export default function RelayBankSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="relay" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-relay-bank-segments ${className}`}/>;}
