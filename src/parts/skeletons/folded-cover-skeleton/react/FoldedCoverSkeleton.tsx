'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as FoldedCoverSkeletonProps };
/** 図版の表紙と本文を薄い返しでつなぎ、表紙だけがゆっくり傾くスケルトン。 */
export default function FoldedCoverSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="folded-cover-skeleton" />;
}
