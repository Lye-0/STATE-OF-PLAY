'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as TerminalCommandProps };
/** 一体の暗い端末面に実検索と候補を読む。プロンプトの微かな呼吸と、選択した行に沿う静かな応答を持つコマンド。 */
export default function TerminalCommand(props:CommandProps) {
 return <CommandView {...props} skin="terminal-command" />;
}
