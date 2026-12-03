'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as StoneConsoleCommandProps };
/** 静かな銀灰の面へ実検索と候補を刻むコマンド。厚い金属の模型をなくし、連続した淡い反射と小さな押し戻りで研磨感を伝える。 */
export default function StoneConsoleCommand(props:CommandProps) {
 return <CommandView {...props} skin="stone-console-command" />;
}
