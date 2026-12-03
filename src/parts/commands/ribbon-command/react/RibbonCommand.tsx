'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as RibbonCommandProps };
/** 実候補の一つ一つを交互に噛み合う信号片へ組み、分類と実ショートカットの側面が橙と青で立ち上がるコマンドパレット。 */
export default function RibbonCommand(props:CommandProps) {
 return <CommandView {...props} skin="ribbon-command" />;
}
