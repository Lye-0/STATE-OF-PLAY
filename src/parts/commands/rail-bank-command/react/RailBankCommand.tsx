'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as RailBankCommandProps };
/** 群ごとの青白い操作面を磁性の短い縁へ留め、選択した候補と検索口に同じ冷光が通るコマンドパレット。 */
export default function RailBankCommand(props:CommandProps) {
 return <CommandView {...props} skin="rail-bank-command" />;
}
