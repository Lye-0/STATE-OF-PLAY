'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as OpenPlinthTimelineProps };
/** 開いた小さな台座が日時と記録を一緒に支え、連続する床で順序を示すタイムライン。 */
export default function OpenPlinthTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="open-plinth-timeline" />;
}
