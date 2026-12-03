'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as LedgerEventTimelineProps };
/** 細い帳簿の日時欄と本文列を同じ基準へ揃え、記録の区切りを活字で示すタイムライン。 */
export default function LedgerEventTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="ledger-event-timeline" />;
}
