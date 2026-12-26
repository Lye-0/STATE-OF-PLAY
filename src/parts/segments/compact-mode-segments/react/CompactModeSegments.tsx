'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 編集モードを短い角丸の帯で示す。 */
export default function CompactModeSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="compact" className={`sop-compact-mode-segments ${className}`}/>;}
