'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 交差する織り目が選択に合わせて動く。 */
export default function WeftSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="weft" className={`sop-weft-segments ${className}`}/>;}
