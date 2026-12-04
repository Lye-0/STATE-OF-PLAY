'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as FoldedMemoryTimelineProps };
/** 日時と本文を同じ小さな折り紙に載せ、外縁の返しが記録の連なりを支えるタイムライン。 */
export default function FoldedMemoryTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="folded-memory-timeline" />;
}
