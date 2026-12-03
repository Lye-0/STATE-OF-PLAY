'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CallSignCommandProps };
/** 実ショートカットを読むと、対応するコマンド面が起き上がる符号盤。キーと操作名が一つの面で返答する。 */
export default function CallSignCommand(props:CommandProps) {
 return <CommandView {...props} skin="call-sign-command" />;
}
