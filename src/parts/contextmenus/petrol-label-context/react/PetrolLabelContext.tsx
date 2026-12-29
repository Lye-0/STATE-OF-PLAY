'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetrolLabelContextProps };
/** スタジオの波形を音声キーの上に置く。音量のバーは操作位置に合わせて伸縮する。 */
export default function PetrolLabelContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="petrol-label-context" />;
}
