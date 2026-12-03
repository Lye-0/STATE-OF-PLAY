'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CallSignCommandProps };
/** 実shortcutを先頭の小さな符号列へ揃え、名前と補足を広く読むコマンド。静かな信号盤として、選択の光が本文へ続く。 */
export default function CallSignCommand(props:CommandProps) {
 return <CommandView {...props} skin="call-sign-command" />;
}
