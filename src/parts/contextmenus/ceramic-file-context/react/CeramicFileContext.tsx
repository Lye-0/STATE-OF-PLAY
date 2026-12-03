'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CeramicFileContextProps };
/** 広さの異なる実操作片が、一つの釉薬面を作る。選択した片から小さな弾性が周囲へ伝わり、保持した状態は受けへ沈む。 */
export default function CeramicFileContext(props:ContextProps) {
 return <ContextView {...props} skin="ceramic-file-context" />;
}
