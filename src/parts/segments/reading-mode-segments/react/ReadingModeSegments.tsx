'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 読書時の行間設定を一段の見出しにする。 */
export default function ReadingModeSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="reading" className={`sop-reading-mode-segments ${className}`}/>;}
