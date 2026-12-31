'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as InkContextProps };
/** 一冊の随筆を縦罫と明朝体で組む。動詞の横に短い朱線を引き、次の行では先端から描き直す。 */
export default function InkContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="ink-context" />;
}
