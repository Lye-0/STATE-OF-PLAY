'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as OrbitContextProps };
/** 実際のaction数と順序で操作片を円環へ置き、中央に実対象を示すメニュー。長文・分類付き・多数項目は読める一覧へ、短い画面は小さいキー列へ切り替わる。 */
export default function OrbitContext(props:ContextProps) {
 return <ContextView {...props} skin="orbit-context" />;
}
