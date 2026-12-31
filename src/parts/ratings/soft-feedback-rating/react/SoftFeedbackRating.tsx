'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as SoftFeedbackRatingProps };
/** 点数ごとに口元の違う顔で気分を選ぶ。 */
export default function SoftFeedbackRating(props: RatingProps) {
  return <RatingView {...props} skin="soft-feedback-rating" />;
}
