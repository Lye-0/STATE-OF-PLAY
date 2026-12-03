'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CornerGateCommandProps };
/** 候補名を固定したまま、ショートカット側の深い青のプリズムが開く白と朱色のコマンド。 */
export default function CornerGateCommand(props:CommandProps) {
 return <CommandView {...props} skin="corner-gate-command" />;
}
