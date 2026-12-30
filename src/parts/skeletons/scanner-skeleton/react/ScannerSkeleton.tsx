'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as ScannerSkeletonProps };
/** フィルムの一コマずつを細い露光線が通過する。送り穴を上下に切り抜いた横長のネガ。 */
export default function ScannerSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="scanner-skeleton" />;
}
