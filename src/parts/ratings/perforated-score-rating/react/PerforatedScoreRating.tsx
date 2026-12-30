'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as PerforatedScoreRatingProps };
/** 半券のミシン目を残し、使用した切符を一枚ずつ切り下げる。 */
export default function PerforatedScoreRating(props: RatingProps) {
  return <RatingView {...props} skin="perforated-score-rating" />;
}
