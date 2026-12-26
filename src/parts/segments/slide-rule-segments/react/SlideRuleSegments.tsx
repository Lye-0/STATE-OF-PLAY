'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 精度に応じて副尺の線が中央へ寄る。 */
export default function SlideRuleSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="slide" className={`sop-slide-rule-segments ${className}`}/>;}
