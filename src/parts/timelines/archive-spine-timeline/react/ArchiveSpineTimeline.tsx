'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as ArchiveSpineTimelineProps };
/** 小さな背の綴じが日時と記録紙を留め、時系列を一冊の索引として読むタイムライン。 */
export default function ArchiveSpineTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="archive-spine-timeline" />;
}
