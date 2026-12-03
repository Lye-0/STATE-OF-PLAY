'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as PressboardCommandProps };
/** 紫の実操作キーを厚い樹脂として成形し、選択時に背面の深さが沈むコマンド。 */
export default function PressboardCommand(props:CommandProps) {
 return <CommandView {...props} skin="pressboard-command" />;
}
