'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CrosshairActionContextProps };
/** 実際の操作名を不均等な余白の中に配する、小さな活字のコンステレーション。 */
export default function CrosshairActionContext(props:ContextProps) {
 return <ContextView {...props} skin="crosshair-action-context" />;
}
