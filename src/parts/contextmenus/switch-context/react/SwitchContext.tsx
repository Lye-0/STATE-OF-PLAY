'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SwitchContextProps };
/** 右手で切り替える更新ログ。二つのスイッチの状態を、閉じた後にもつまみの位置で確認できる。 */
export default function SwitchContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition wb-switch-preview ${props.className??''}`} skin="switch-context" />;
}
