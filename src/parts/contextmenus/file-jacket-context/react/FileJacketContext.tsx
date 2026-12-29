'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FileJacketContextProps };
/** フォルダーのタブを誌名に見立てる。上端を残した紙面から編集操作を選ぶ。 */
export default function FileJacketContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="file-jacket-context" />;
}
