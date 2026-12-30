'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as CompactScoreRatingProps };
/** 選択値を太字で確認する短い横並びの採点欄。 */
export default function CompactScoreRating(props: RatingProps) {
  return <RatingView {...props} skin="compact-score-rating" />;
}
