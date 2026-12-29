'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as OpenCornerContextProps };
/** ファインダーの四隅が開閉する。縦の操作一覧から照準を合わせると対象の行だけに枠が現れる。 */
export default function OpenCornerContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="open-corner-context" />;
}
