'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DeckCommandProps };
/** 実コマンドごとの傾いた背面が選択時に沈み、本当の親階層の戻りキーも別の深さへ組まれるコマンドパレット。文字と実操作位置は固定する。 */
export default function DeckCommand(props:CommandProps) {
 return <CommandView {...props} skin="deck-command" />;
}
