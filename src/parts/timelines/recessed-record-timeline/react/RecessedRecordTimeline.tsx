'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as RecessedRecordTimelineProps };
/** 浅い保持溝が日時と記録片を収め、狭い本文列を作らず一覧を支えるタイムライン。 */
export default function RecessedRecordTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="recessed-record-timeline" />;
}
