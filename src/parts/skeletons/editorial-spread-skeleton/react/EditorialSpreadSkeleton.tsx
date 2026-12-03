'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as EditorialSpreadSkeletonProps };
/** 図版と本文の二列を小さな組版にまとめ、余白のリズムで読み込み予定を伝えるスケルトン。 */
export default function EditorialSpreadSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="editorial-spread-skeleton" />;
}
