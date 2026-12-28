'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ThinStepContextProps };
/** 薄い段を交互に並べる。選んだ段の下辺から白い光が入る。 */
export default function ThinStepContext(props:ContextProps) {
 return <ContextView {...props} skin="thin-step-context" />;
}
