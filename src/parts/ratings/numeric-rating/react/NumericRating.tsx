'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as NumericRatingProps };
/** 数字の下を一続きの帯が走り、到達した段階を示す。 */
export default function NumericRating(props: RatingProps) {
  return <RatingView {...props} skin="numeric-rating" />;
}
