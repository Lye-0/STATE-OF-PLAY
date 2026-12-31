'use client';
import React from 'react';
import {SegmentView,type SegmentProps} from '../../../../shared/segment-view';
import '../styles.css';
export type {SegmentProps,SegmentItem} from '../../../../shared/segment-view';
/** 連番を小さく添えて読書キューを区別する。 */
export default function CountedSegments({className='',...props}:SegmentProps){return <SegmentView {...props} data-edition="counted" className={`sop-counted-segments ${className}`}/>;}
