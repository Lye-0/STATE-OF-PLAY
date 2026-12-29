'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ThinStepContextProps };
/** 長さの異なる水平の段を下りる。キーボードで移ると段の下端から光が現れる。 */
export default function ThinStepContext(props:ContextProps) {
 return <ContextView {...props} skin="thin-step-context" />;
}
