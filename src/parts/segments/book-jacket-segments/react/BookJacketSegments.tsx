'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 折り返した装丁の背が見出しを挟む。 */
export default function BookJacketSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="book" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-book-jacket-segments ${className}`}/>;}
