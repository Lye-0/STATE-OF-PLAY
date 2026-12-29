'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipContextProps };
/** 伝票の縦帯に対象名を残し、右側で操作を選ぶ。注目した行に短い見出し線が入る。 */
export default function SlipContext(props:ContextProps) {
 return <ContextView {...props} skin="slip-context" />;
}
