'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as PianoCommandProps };
/** 実コマンドを押し込む鍵盤。選択の重みと下段の検索スリットが一体になったキーベッド。 */
export default function PianoCommand(props:CommandProps) {
 return <CommandView {...props} skin="piano-command" />;
}
