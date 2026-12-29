'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailBraceContextProps };
/** スコープの左端に短い括弧を立て、右側の縦長の案内窓へ移動先の操作を集める。 */
export default function RailBraceContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-brace-context" />;
}
