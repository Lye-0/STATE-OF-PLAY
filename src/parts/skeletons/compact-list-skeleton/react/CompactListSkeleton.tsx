'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as CompactListSkeletonProps };
/** 一覧の先頭に小さな差出人欄を残し、件名と時刻の二つの長さで密度を示す。 */
export default function CompactListSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="compact-list-skeleton" />;
}
