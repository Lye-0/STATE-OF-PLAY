'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as DoubleSillContextProps };
/** 実操作の群を二つの読み幅へ分けるメニュー。重い二重線をなくし、上の実行列と下の状態群を静かな段としてまとめる。 */
export default function DoubleSillContext(props:ContextProps) {
 return <ContextView {...props} skin="double-sill-context" />;
}
