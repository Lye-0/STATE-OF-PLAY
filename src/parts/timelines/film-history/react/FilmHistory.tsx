'use client';
import React from 'react';
import {TimelineView,type TimelineProps} from '../../../../shared/signature/timeline-view';
import '../styles.css';
export type { TimelineProps as FilmHistoryProps };
/** フィルムのコマを横送りし、選んだカットの下に編集メモを開く。 */
export default function FilmHistory(props: TimelineProps) {
  return <TimelineView {...props} skin="film-history" />;
}
