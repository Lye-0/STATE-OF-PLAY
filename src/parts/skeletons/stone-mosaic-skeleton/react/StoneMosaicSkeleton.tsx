'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as StoneMosaicSkeletonProps };
/** 画像と関連片を小さな石のモザイクとして組み、本文の行を同じ読み取り面に保つスケルトン。 */
export default function StoneMosaicSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="stone-mosaic-skeleton" />;
}
