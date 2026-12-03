'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as FoldedCommandProps };
/** 青い屈折面へ実際の候補とキーを刻み、選択した面にオパールの光が広がるコマンドパレット。 */
export default function FoldedCommand(props:CommandProps) {
 return <CommandView {...props} skin="folded-command" />;
}
