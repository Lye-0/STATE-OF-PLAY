'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as PaperTimelineProps };
/** 封筒の宛名を読むように、発送の日と状態を左右の端にそろえる。 */
export default function PaperTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="paper-timeline" />;
}
