'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** スイッチの爪が選択した強さに噛み合う。 */
export default function DetentCrownSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="detent" className={`sop-detent-crown-segments ${className}`}/>;}
