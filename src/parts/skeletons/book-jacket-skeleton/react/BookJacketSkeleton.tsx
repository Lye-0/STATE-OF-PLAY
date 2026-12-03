'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as BookJacketSkeletonProps };
/** 左右の表紙と細い背を開いたジャケットへ組み、見出しと本文の読み込みを予告するスケルトン。 */
export default function BookJacketSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="book-jacket-skeleton" />;
}
