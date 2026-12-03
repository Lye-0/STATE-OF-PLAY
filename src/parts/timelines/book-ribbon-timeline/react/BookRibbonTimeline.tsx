'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as BookRibbonTimelineProps };
/** 日時の短い栞が本文の頁端を留め、読書の流れで出来事をたどるタイムライン。 */
export default function BookRibbonTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="book-ribbon-timeline" />;
}
