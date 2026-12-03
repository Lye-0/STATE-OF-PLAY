'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CabledCommandProps };
/** 実際に子階層を持つ候補だけを分岐した緑の面にし、末端の実行キーを青い面に分けるコマンド。 */
export default function CabledCommand(props:CommandProps) {
 return <CommandView {...props} skin="cabled-command" />;
}
