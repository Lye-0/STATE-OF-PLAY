'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CornerGateCommandProps };
/** 検索スリットを境に操作面が左右からひらく。選択した面は読み軸へ向き、子候補も同じ門から現れる。 */
export default function CornerGateCommand(props:CommandProps) {
 return <CommandView {...props} skin="corner-gate-command" />;
}
