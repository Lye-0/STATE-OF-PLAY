'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as WedgeScaleRatingProps };
/** 斜めの断面がつながり、ひと続きの楔になる。 */
export default function WedgeScaleRating(props: RatingProps) {
  return <RatingView {...props} skin="wedge-scale-rating" />;
}
