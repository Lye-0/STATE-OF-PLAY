'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SteppedDocumentContextProps };
/** 文字の級数を一段ずつ下げていく書体見本。選ぶ行にだけ活字の下線を引く。 */
export default function SteppedDocumentContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="stepped-document-context" />;
}
