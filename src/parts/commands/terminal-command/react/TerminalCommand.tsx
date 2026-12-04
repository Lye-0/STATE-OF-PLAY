'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as TerminalCommandProps };
/** 入力・補完候補・実行の痕跡がつながる一枚の端末。実際に選んだ操作だけが起点へ残る。 */
export default function TerminalCommand(props:CommandProps) {
 return <CommandView {...props} skin="terminal-command" />;
}
