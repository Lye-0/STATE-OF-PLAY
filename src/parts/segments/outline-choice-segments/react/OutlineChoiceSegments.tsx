'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 共有範囲を線で囲み色に頼らず識別する。 */
export default function OutlineChoiceSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="outline" className={`sop-outline-choice-segments ${className}`}/>;}
