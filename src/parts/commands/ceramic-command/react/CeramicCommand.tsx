'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CeramicCommandProps };
/** 実候補をなめらかな楕円の周囲へ置くコマンド。硬い切り欠きや金色の強調をやめ、静かな周回光と柔らかな操作面で独自の空間を作る。 */
export default function CeramicCommand(props:CommandProps) {
 return <CommandView {...props} skin="ceramic-command" />;
}
