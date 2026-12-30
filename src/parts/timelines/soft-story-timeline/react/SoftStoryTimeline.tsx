'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as SoftStoryTimelineProps };
/** 写真集の見開きに合わせ、日付の余白と丸い背を左右交互に配置する。 */
export default function SoftStoryTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="soft-story-timeline" />;
}
