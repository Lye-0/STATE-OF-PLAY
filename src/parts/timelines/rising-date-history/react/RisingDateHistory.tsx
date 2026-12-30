'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as RisingDateHistoryProps };
/** 登りの標高差を段状の余白で示し、時刻の横から次の足場へ折れ線を伸ばす。 */
export default function RisingDateHistory(props: TimelineProps) {
  return <TimelineView {...props} skin="rising-date-history" />;
}
