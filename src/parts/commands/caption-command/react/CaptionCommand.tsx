'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CaptionCommandProps };
/** 実操作名が読みの見出しへ移り、その言葉の補足が同じ基準線からひらく。活字片のモザイクとは異なる、一続きのキャプション。 */
export default function CaptionCommand(props:CommandProps) {
 return <CommandView {...props} skin="caption-command" />;
}
