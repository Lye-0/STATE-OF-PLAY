'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipContextProps };
/** 配送先を転記する伝票。対象の名前は左の背に残し、右の行だけで処理を選ぶ。 */
export default function SlipContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="slip-context" />;
}
