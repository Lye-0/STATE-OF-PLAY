'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as PulseSkeletonProps };
/** 発車標の小さな灯が順に呼吸し、時刻を待つ一行へ視線を集める。 */
export default function PulseSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="pulse-skeleton" />;
}
