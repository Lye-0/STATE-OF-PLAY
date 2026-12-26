'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** テープの斜めの継ぎ目で素材を分ける。 */
export default function TapeSpliceSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="tape" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-tape-splice-segments ${className}`}/>;}
