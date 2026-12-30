'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as DialmarkHistoryProps };
/** 月の満ち欠けを開閉に連動させ、観測時刻を天体のすぐ下に組んだ星図。 */
export default function DialmarkHistory(props: TimelineProps) {
  return <TimelineView {...props} skin="dialmark-history" />;
}
