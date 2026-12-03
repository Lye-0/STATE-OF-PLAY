'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CornerGateCommandProps };
/** 実検索を左の小さな入力室へ、候補を右の広い面へ置くコマンド。低彩度の紫灰と二つの読み幅で、検索から実行への流れを作る。 */
export default function CornerGateCommand(props:CommandProps) {
 return <CommandView {...props} skin="corner-gate-command" />;
}
