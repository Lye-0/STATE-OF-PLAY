'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as FoldedCommandProps };
/** 実候補を広い葉のような面へ少しずつ開くコマンド。硬い折り角を廃し、なめらかな位置のずれと軽い押し戻りで紙面の流れを作る。 */
export default function FoldedCommand(props:CommandProps) {
 return <CommandView {...props} skin="folded-command" />;
}
