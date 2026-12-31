'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** サテンの反射がキーの端から抜ける。 */
export default function SatinKeySegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="satin" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-satin-key-segments ${className}`}/>;}
