'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CeramicCommandProps };
/** 深紅の実コマンド面と金色の実キー表示を漆の操作片へ組み、現在の選択にだけ滑らかな縁の光が通るコマンドパレット。 */
export default function CeramicCommand(props:CommandProps) {
 return <CommandView {...props} skin="ceramic-command" />;
}
