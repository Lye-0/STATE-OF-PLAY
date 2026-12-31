'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as EditorialTypeSkeletonProps };
/** 見出しを大きな二行の活字として組み、段落は左端から行ごとに組み上げる。 */
export default function EditorialTypeSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="editorial-type-skeleton" />;
}
