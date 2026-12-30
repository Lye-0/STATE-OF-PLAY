'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as CeramicCardSkeletonProps };
/** 釉薬の濃淡が器の口から高台へ流れ、右側に品名の余白を取る。 */
export default function CeramicCardSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="ceramic-card-skeleton" />;
}
