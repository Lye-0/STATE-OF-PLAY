'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as MonogramCommandProps };
/** 実際のコマンド名の頭文字を活字として組み、黒い読字面と銀色の打刻面で選択を伝えるコマンド。 */
export default function MonogramCommand(props:CommandProps) {
 return <CommandView {...props} skin="monogram-command" />;
}
