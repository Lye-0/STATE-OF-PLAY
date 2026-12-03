'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ScrollCommandProps };
/** 実際の操作名と補足を同じ温かな面の二つの読取列へ分けるコマンド。折り目や二色の断層を使わず、文字の関係と余白で組む。 */
export default function ScrollCommand(props:CommandProps) {
 return <CommandView {...props} skin="scroll-command" />;
}
