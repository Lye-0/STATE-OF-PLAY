'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as WarmJournalTimelineProps };
/** 焙煎の時刻を余白に書き込む。開いた項目は手帳の横罫に沿って本文が続く。 */
export default function WarmJournalTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="warm-journal-timeline" />;
}
