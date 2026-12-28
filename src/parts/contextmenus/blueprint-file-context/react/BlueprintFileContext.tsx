'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as BlueprintFileContextProps };
/** 図面の接点を三つの工具と二つのスイッチにまとめる。選択した工具の足元に青い目盛りが伸びる。 */
export default function BlueprintFileContext(props:ContextProps) {
 return <ContextView {...props} skin="blueprint-file-context" />;
}
