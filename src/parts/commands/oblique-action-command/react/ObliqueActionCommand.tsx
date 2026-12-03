'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ObliqueActionCommandProps };
/** 実候補を少しずつずらした余白へ置くコマンド。鋭い斜面を使わず、静かな紫灰の操作面と自然な押し戻りで流れを作る。 */
export default function ObliqueActionCommand(props:CommandProps) {
 return <CommandView {...props} skin="oblique-action-command" />;
}
