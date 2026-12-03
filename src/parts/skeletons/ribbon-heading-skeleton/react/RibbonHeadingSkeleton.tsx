'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as RibbonHeadingSkeletonProps };
/** 見出しの短冊だけに折り返しを添え、図版と本文を静かな余白で揃えるスケルトン。 */
export default function RibbonHeadingSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="ribbon-heading-skeleton" />;
}
