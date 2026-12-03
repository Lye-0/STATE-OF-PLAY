'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetrolLabelContextProps };
/** 実際のshortcutを左側の大きなルーバー面へ、実行名を右へ分け、選択で銀色の背面を返すメニュー。 */
export default function PetrolLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="petrol-label-context" />;
}
