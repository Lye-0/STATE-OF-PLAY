'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CeramicFileContextProps };
/** 四枚の陶片がかみ合う窯出しの記録。角の向きが違う釉薬の面を押すと内側に光が差す。 */
export default function CeramicFileContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="ceramic-file-context" />;
}
