'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HangerActionContextProps };
/** 実操作票の保持端は固定し、選択した票の読み面が下へほどける。票と票の隙間も同じリズムで変わる。 */
export default function HangerActionContext(props:ContextProps) {
 return <ContextView {...props} skin="hanger-action-context" />;
}
