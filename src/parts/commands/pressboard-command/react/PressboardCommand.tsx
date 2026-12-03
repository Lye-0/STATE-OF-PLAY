'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as PressboardCommandProps };
/** 実コマンドを三列の操作面へ組み、押した瞬間の小さな沈みと滑らかな復帰で応えるコマンド。色や厚い縁ではなく、指に応じる面のまとまりを作る。 */
export default function PressboardCommand(props:CommandProps) {
 return <CommandView {...props} skin="pressboard-command" />;
}
