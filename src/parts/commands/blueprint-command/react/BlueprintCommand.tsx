'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BlueprintCommandProps };
/** 実候補を薄い連続グリッドへ組む明色のコマンド。厚い陶の形や赤い選択面を外し、読取区画と淡い反射の変化で探す。 */
export default function BlueprintCommand(props:CommandProps) {
 return <CommandView {...props} skin="blueprint-command" />;
}
