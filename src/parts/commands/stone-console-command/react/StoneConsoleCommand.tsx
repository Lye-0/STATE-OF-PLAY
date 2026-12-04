'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as StoneConsoleCommandProps };
/** 実候補の受け面が選択に合わせて沈み、隣の小面が支える。薄い鉱物の質感と弾性で扱うタクタイル・コンソール。 */
export default function StoneConsoleCommand(props:CommandProps) {
 return <CommandView {...props} skin="stone-console-command" />;
}
