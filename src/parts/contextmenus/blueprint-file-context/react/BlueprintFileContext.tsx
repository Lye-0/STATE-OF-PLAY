'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as BlueprintFileContextProps };
/** 立体図の座標に合わせて工具を配置。青い工具面の下に図面の表示設定を置く。 */
export default function BlueprintFileContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="blueprint-file-context" />;
}
