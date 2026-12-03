'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ArcLabelContextProps };
/** 操作名を一体の横帯に、実状態を独立した下段へ置くアクションスペクトラム。 */
export default function ArcLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="arc-label-context" />;
}
