'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetalContextProps };
/** 上段の花弁が開き、二つの丸い状態面が下から受け止める。 */
export default function PetalContext(props:ContextProps) {
 return <ContextView {...props} skin="petal-context" />;
}
