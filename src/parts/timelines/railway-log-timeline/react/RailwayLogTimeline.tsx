'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as RailwayLogTimelineProps };
/** 二本の細いレールへ実駅と記録を近づけ、日付から本文まで同じ行でたどるタイムライン。 */
export default function RailwayLogTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="railway-log-timeline" />;
}
