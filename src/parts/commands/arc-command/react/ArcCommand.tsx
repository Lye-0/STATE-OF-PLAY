'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ArcCommandProps };
/** 候補の弧が検索ドックを囲む。選択した面へ弧の支点が寄り、絞り込みと階層移動も同じ湾へ収まる。 */
export default function ArcCommand(props:CommandProps) {
 return <CommandView {...props} skin="arc-command" />;
}
