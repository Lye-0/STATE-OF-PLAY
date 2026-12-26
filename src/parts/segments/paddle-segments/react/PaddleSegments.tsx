'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 小さなパドルで揃え位置を指す。 */
export default function PaddleSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="paddle" className={`sop-paddle-segments ${className}`}/>;}
