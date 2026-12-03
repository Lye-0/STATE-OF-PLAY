'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as StitchedHistoryTimelineProps };
/** 細い糸が日時と布の記録片を縁で留め、読み取り面を分断せずにつなぐタイムライン。 */
export default function StitchedHistoryTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="stitched-history-timeline" />;
}
