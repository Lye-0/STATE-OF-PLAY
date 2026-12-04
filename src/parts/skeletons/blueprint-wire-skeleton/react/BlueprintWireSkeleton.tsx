'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as BlueprintWireSkeletonProps };
/** 設計図の細い外縁が図版・補助枠・本文の位置を予告する、線で組み立つスケルトン。 */
export default function BlueprintWireSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="blueprint-wire-skeleton" />;
}
