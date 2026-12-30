'use client';
import React from 'react';
import {RatingView,type RatingProps} from '../../../../shared/signature/rating-view';
import '../styles.css';
export type { RatingProps as BarRatingProps };
/** 左から順にバーが伸び、選択した高さまで音量計のように満ちる。 */
export default function BarRating(props: RatingProps) {
  return <RatingView {...props} skin="bar-rating" />;
}
