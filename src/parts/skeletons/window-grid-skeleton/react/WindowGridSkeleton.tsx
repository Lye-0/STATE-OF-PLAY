'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as WindowGridSkeletonProps };
/** 四つの図版予定を二列の窓へ配し、各窓の呼吸と下の本文行で待機を伝えるスケルトン。 */
export default function WindowGridSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="window-grid-skeleton" />;
}
