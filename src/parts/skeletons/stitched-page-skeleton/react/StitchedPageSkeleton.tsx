'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as StitchedPageSkeletonProps };
/** 本文と図版を綴じる小さな糸目を紙端に通し、行ごとの濃淡が順に呼吸するスケルトン。 */
export default function StitchedPageSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="stitched-page-skeleton" />;
}
