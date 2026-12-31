'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 二つのリールの間をテープが横切る。 */
export default function SpoolWindowSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="spool" markerArt={<span className="sop-segment-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-spool-window-segments ${className}`}/>;}
