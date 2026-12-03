'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as StoneConsoleCommandProps };
/** 黒い検索スロットと銀色の実コマンド面を研磨された操作キーとして組み、選択した面だけを青黒いくぼみに切り替えるコマンドパレット。 */
export default function StoneConsoleCommand(props:CommandProps) {
 return <CommandView {...props} skin="stone-console-command" />;
}
