'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as WireframeSkeletonProps };
/** 展開図の外枠を四隅のトンボで示し、内側だけに寸法線を引く。 */
export default function WireframeSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="wireframe-skeleton" />;
}
