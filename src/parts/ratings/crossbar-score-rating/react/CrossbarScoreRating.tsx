'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as CrossbarScoreRatingProps };
/** 水平線をまたぐ縦線が、強度に応じて上下へ伸びる。 */
export default function CrossbarScoreRating(props: RatingProps) {
  return <RatingView {...props} skin="crossbar-score-rating" />;
}
