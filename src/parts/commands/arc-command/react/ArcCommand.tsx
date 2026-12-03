'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ArcCommandProps };
/** 実候補の下に深い検索スロットを据え、結果を読みながら手元の入力で絞り込む銅色のコマンドパレット。実操作片の曲面と入力位置を一つのドックへ組む。 */
export default function ArcCommand(props:CommandProps) {
 return <CommandView {...props} skin="arc-command" />;
}
