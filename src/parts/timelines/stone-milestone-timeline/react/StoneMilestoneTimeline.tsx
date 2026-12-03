'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as StoneMilestoneTimelineProps };
/** 小さな石の日時標を細い道で結び、本文を圧迫せず出来事の距離を読めるタイムライン。 */
export default function StoneMilestoneTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="stone-milestone-timeline" />;
}
