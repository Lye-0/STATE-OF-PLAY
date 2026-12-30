'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as SoftPreviewSkeletonProps };
/** 重ねた栞の切り込みと短い見出しで、後で読む記事の保存先を予告する。 */
export default function SoftPreviewSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="soft-preview-skeleton" />;
}
