'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as WarmReaderRatingProps };
/** ページの端に星を並べ、余白には直前の点数を残す。 */
export default function WarmReaderRating(props: RatingProps) {
  return <RatingView {...props} skin="warm-reader-rating" />;
}
