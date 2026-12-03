'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BlueprintCommandProps };
/** 黒い検索口と白磁の実操作面を一体の溝として成形し、選択した候補へ鮮やかな朱のくぼみが現れるコマンドパレット。 */
export default function BlueprintCommand(props:CommandProps) {
 return <CommandView {...props} skin="blueprint-command" />;
}
