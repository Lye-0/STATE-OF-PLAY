'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as CompactTimelineProps };
/** 配信時刻を細い字幕帯にそろえ、展開中の行にだけ再生位置を引く。 */
export default function CompactTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="compact-timeline" />;
}
