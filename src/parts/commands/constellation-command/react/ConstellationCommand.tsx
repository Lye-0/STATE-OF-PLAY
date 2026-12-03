'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ConstellationCommandProps };
/** 実分類と候補を細い経路と節点でつなぐコマンド。暗い無彩色に小さな光の呼吸を置き、選択の位置を自然にたどる。 */
export default function ConstellationCommand(props:CommandProps) {
 return <CommandView {...props} skin="constellation-command" />;
}
