'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ScrollCommandProps };
/** 実際の候補名と説明を二枚の青磁色のフラップへ載せ、選択した背面だけが開くコマンド。 */
export default function ScrollCommand(props:CommandProps) {
 return <CommandView {...props} skin="scroll-command" />;
}
