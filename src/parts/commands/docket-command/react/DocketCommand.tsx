'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DocketCommandProps };
/** 実検索と候補を細い欄外索引へ添えるコマンド。温かな低彩度の紙面に、縦の小見出しと広い本文の関係を保つ。 */
export default function DocketCommand(props:CommandProps) {
 return <CommandView {...props} skin="docket-command" />;
}
