'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ExplainedActionContextProps };
/** 公開ガイドの編集メニュー。上部の帯で選んだ操作を読み直せる。公開に影響する項目だけ補足を添える。 */
export default function ExplainedActionContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="explained-action-context" />;
}
