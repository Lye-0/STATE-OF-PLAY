'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as NumberChoiceRatingProps };
/** 選んだ数字を丸で囲むアンケート用紙。 */
export default function NumberChoiceRating(props: RatingProps) {
  return <RatingView {...props} skin="number-choice-rating" />;
}
