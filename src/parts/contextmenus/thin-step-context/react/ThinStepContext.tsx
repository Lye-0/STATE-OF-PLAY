'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ThinStepContextProps };
/** 立面図のレイヤーを三層で表現。横幅の違う操作を段状に重ねて輪郭を際立たせる。 */
export default function ThinStepContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="thin-step-context" />;
}
