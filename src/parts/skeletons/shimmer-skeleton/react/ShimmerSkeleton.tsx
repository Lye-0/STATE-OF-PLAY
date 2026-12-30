'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as ShimmerSkeletonProps };
/** 水平に流れる反射を川面の帯に限定し、記事の見出しは静かに残す。 */
export default function ShimmerSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="shimmer-skeleton" />;
}
