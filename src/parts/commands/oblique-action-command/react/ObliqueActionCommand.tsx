'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ObliqueActionCommandProps };
/** 本文と注の読み軸が、選択した言葉へ向かって静かに整う。薄い斜面と動的な字間で読む編集面。 */
export default function ObliqueActionCommand(props:CommandProps) {
 return <CommandView {...props} skin="oblique-action-command" />;
}
