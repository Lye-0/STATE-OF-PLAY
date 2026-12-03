'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CaptionCommandProps };
/** 実分類に含まれる候補数に応じて一枚の接合面を1・2・3の操作片へ分け、検索と実キーを同じ銅色の複合面で照合するコマンドパレット。 */
export default function CaptionCommand(props:CommandProps) {
 return <CommandView {...props} skin="caption-command" />;
}
