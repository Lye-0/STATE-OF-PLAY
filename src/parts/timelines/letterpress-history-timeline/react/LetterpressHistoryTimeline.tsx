'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as LetterpressHistoryTimelineProps };
/** 日時の活字と本文を同じ組版台へ揃え、小さな字面の強弱で記録を読むタイムライン。 */
export default function LetterpressHistoryTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="letterpress-history-timeline" />;
}
