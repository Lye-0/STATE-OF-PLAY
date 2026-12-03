'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as LedgerCommandProps };
/** 実際の分類・操作名・補足・shortcutを四つの読む位置へ揃えるコマンド。カードの反復をやめ、温かな一枚の照合面へ組む。 */
export default function LedgerCommand(props:CommandProps) {
 return <CommandView {...props} skin="ledger-command" />;
}
