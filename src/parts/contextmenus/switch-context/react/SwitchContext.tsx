'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SwitchContextProps };
/** 実行と状態を静かな一体面で切り替えるメニュー。実チェック状態を小さなスイッチ形へ置き、選択面が滑らかに移る。 */
export default function SwitchContext(props:ContextProps) {
 return <ContextView {...props} skin="switch-context" />;
}
