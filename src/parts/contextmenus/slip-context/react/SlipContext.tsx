'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipContextProps };
/** 実操作を上段の短いツール群へ、実状態を下段の照合列へ組むメニュー。強い橙のタブを外し、静かな青灰の一体面で扱う。 */
export default function SlipContext(props:ContextProps) {
 return <ContextView {...props} skin="slip-context" />;
}
