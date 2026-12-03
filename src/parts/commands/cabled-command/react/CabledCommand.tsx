'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CabledCommandProps };
/** 実際の子階層を持つ操作だけを内側の読取面へ分岐させるコマンド。線や色の配線図を作らず、実行列と実階層の奥行きで読む。 */
export default function CabledCommand(props:CommandProps) {
 return <CommandView hierarchyPreview {...props} skin="cabled-command" />;
}
