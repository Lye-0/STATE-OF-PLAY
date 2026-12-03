'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as LetterpressLayoutSkeletonProps };
/** 短い活字ブロックと図版を組み版の基準に揃え、細い版端で読み込み予定を示すスケルトン。 */
export default function LetterpressLayoutSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="letterpress-layout-skeleton" />;
}
