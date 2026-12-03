'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CeramicFileContextProps };
/** 実操作を緩い曲線の余白へ置く明色のメニュー。厚い陶の棚を外し、薄い操作面の流れと柔らかな反射で扱う。 */
export default function CeramicFileContext(props:ContextProps) {
 return <ContextView {...props} skin="ceramic-file-context" />;
}
