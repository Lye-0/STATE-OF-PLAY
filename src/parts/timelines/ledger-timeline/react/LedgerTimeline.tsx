'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as LedgerTimelineProps };
/** 仕入帳の罫を一行ずつ揃え、展開欄には伝票のような突き出しを作る。 */
export default function LedgerTimeline(props: TimelineProps) {
  return <TimelineView {...props} skin="ledger-timeline" />;
}
