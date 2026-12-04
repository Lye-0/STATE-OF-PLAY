'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as ArchiveFileSkeletonProps };
/** 小さなファイル表紙と見出し・本文を並べ、紙端の索引で読み込みの配置を示すスケルトン。 */
export default function ArchiveFileSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="archive-file-skeleton" />;
}
