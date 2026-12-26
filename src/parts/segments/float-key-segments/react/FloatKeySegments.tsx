'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 水平線の上で発光キーが浮く。 */
export default function FloatKeySegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="float" className={`sop-float-key-segments ${className}`}/>;}
