'use client';
import React from 'react';
import {SkeletonView,type SkeletonProps} from '../../../../shared/signature/skeleton-view';
import '../styles.css';
export type { SkeletonProps as ControlConsoleSkeletonProps };
/** 同期状態の帯、読み取り行、補助キーの予定領域を小さな操作盤へ組み、走査光で待機を伝えるスケルトン。 */
export default function ControlConsoleSkeleton(props: SkeletonProps) {
  return <SkeletonView {...props} skin="control-console-skeleton" />;
}
