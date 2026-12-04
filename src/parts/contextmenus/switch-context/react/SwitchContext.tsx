'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SwitchContextProps };
/** チェック状態を橋の保持として扱う操作盤。実状態の切替が操作列の面と接続の張りを変える。 */
export default function SwitchContext(props:ContextProps) {
 return <ContextView {...props} skin="switch-context" />;
}
