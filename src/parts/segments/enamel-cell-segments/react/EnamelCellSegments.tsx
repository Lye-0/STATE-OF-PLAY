'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 時間帯を光沢のある窓で切り取る。 */
export default function EnamelCellSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="enamel" className={`sop-enamel-cell-segments ${className}`}/>;}
