'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as WarmProjectContextProps };
/** プロジェクト名を見出しに据え、状態の変更を二枚のカードにまとめた。 */
export default function WarmProjectContext(props:ContextProps) {
 return <ContextView {...props} skin="warm-project-context" />;
}
