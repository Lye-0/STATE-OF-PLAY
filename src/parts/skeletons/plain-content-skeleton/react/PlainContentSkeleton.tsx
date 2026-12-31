'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as PlainContentSkeletonProps };
/** 短い案内文を想定し、冒頭一行と段落の行長を分けて本文幅を保つ。 */
export default function PlainContentSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="plain-content-skeleton" />;
}
