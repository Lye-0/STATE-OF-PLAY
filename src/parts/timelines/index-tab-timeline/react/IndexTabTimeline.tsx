'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as IndexTabTimelineProps };
/** 日時の小さな索引タブを同じ辺へ揃え、記録の順序と展開を読みやすくつなぐタイムライン。 */
export default function IndexTabTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="index-tab-timeline" />;
}
