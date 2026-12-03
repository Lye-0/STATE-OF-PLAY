'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DispatchCommandProps };
/** 実分類を左の索引へ、候補を右の連続した読取面へ置くコマンド。強い色面を廃し、二つの読み幅と静かな選択で組む。 */
export default function DispatchCommand(props:CommandProps) {
 return <CommandView {...props} skin="dispatch-command" />;
}
